/** One possible source note after the weekly investigation. Source numbers
 * refer to the visible list in that lesson. These are prompts for comparison,
 * not unique solutions or quotations from the linked works. */
export type SourceNote = [readings: number[], observation: string, interpretation: string, limit: string]
export const evidence: Record<string, SourceNote> = {
  // Era 1
  'reading-traces': [
    [1],
    'On the core I can trace an uneven outline, several adjoining flat faces and ridges where the faces meet. I would put the term “flake scar” from the museum in my second colour.',
    'The positions of several scars make deliberate removal worth testing. I would try fitting a loose flake against one of them.',
    'The picture alone cannot give a date. I would need the findspot and an account of how its layer was dated.',
  ],
  'deep-time': [
    [1],
    'Richter and colleagues report a weighted average of 315,000 ± 34,000 years for heated flints at Jebel Irhoud. The event measured was heating.',
    'A fossil from the same undisturbed deposit may share that age. I would look for evidence that the flints and fossils accumulated together.',
    '“About 300,000 years ago” conveys scale but loses the material, event, stated uncertainty and argument linking the finds.',
  ],
  mobility: [
    [2, 3],
    'The Al Wusta report describes a finger bone, freshwater snails and hippopotamus remains. OpenStax illustrates Mousterian tools from Israel.',
    'I would mark the lake evidence separately at Al Wusta. For the tools, the caption alone justifies a region on my map. A precise dot would need a findspot.',
    'An inland path and a path following the coast for part of the journey could both reach Arabia. The tools alone cannot identify the people who made the journey.',
  ],
  foragers: [
    [1],
    'The Border Cave study compares charred rhizomes with modern Hypoxis. The shape and inner anatomy help identify the plant. Charring records heat.',
    'I would put heating in the direct evidence column. Gathering and transport explain why the stems were in the cave. Their starch makes food preparation plausible.',
    'A charred piece does not record anyone swallowing it. A list of stone tools would miss the plant tissue and might also miss wooden digging equipment.',
  ],
  farming: [
    [1],
    'The abstract reports early cultivation of wild cereals in both the southern-central Levant and the Upper Euphrates. In the next period the Levantine sample has roughly 30% domesticated-type chaff while legumes predominate in the Euphrates sample.',
    'I would put tending cereals and changes in chaff on different rows. They have different regional histories.',
    'A percentage of recovered chaff is a poor estimate of the percentage of food people ate. Preservation and sampling can change the apparent proportions.',
  ],
  ochre: [
    [1],
    'I can trace two sets of oblique marks crossing on the Blombos plaque. At one intersection I would draw both possible orders of the strokes.',
    'A repeated angle suggests planned work. To argue that one cut came later, I would look closely for a groove that interrupts the edge of another.',
    'The catalogue’s age for the plaque does not date individual strokes. Even a confirmed sequence would leave the meaning of the design open.',
  ],
  rooftops: [
    [1, 2],
    'The guide shows close-set buildings with adjacent walls. In my section I would draw two wall thicknesses at a boundary and use a dashed line for the path down a ladder.',
    'Separate walls could let a household rebuild beside an occupied neighbour. A sequence of adjacent roofs could connect several entrances.',
    'I would compare wear near openings and the dates of the houses before drawing a shared route. An artist’s view cannot identify who had permission to cross.',
  ],
  settlement: [
    [1, 2],
    'Çatalhöyük’s crowded dwellings meet a definition based on density. They cannot by themselves establish political control over neighbouring settlements.',
    'Food supplies could support many residents. A new store might then attract specialists, whose work could make expansion easier. I would draw this last relationship as a possible feedback loop.',
    'I have no dated event that identifies the immediate trigger. A workshop older than the store would force me to rethink the direction of the first arrow.',
  ],

  // Era 2
  uruk: [
    [1, 2],
    'At Uruk, many similar bowls occur in a city with specialised work. At Shakhi Kora, researchers tested residues in bevelled-rim bowls and identified animal fats consistent with preparing meat.',
    'I would include meat among the possible contents when designing tests at Uruk. Similar shapes make a comparison useful, even if kitchens used the bowls differently.',
    'A residue belongs to the sampled vessel. To claim a meat ration at Uruk I would need local traces and some evidence of distribution to workers.',
  ],
  'clay-accounts': [
    [1],
    'On Met tablet 1988.433.2 I can see lines dividing a face into compartments. The record proposes readings for the grains and notes the absence of verbs.',
    'In a spreadsheet I would enter the visible mark and its position, then keep “barley” as a proposed reading in a separate column. I would mark the transfer direction as unknown.',
    'A guess about direction could reverse a balance. A second record naming the payer or recipient would help more than a sharper photograph of an already legible sign.',
  ],
  nile: [
    [1, 2],
    'In Hsu’s discussion of the Palermo Stone, measurements occupy a distinct space below entries for years. Identifying a measurement as the height of the Nile is a further step.',
    'I would ask where the zero level was, then compare a reading near the river in Upper Egypt with a field behind a bank in the delta. The same rise could leave different depths of water over the crops.',
    'The stone cannot supply both local observations. A forecast of grain dues would require information about the condition of channels and fields.',
  ],
  giza: [
    [1, 2],
    'Merer’s crew moved limestone by boat from Tura towards Khufu’s pyramid complex. Wadi al-Jarf, on the Red Sea, is where the record turned up. I would put a document symbol there, away from the cargo arrow.',
    'The excavated settlement adds a second problem to the journey. People moving stone needed meals, and food preparation left traces on land.',
    'A boat journey ends before the stone reaches its final height. Neither the itinerary nor evidence of bread production selects a particular lifting method.',
  ],
  indus: [
    [1],
    'In the First Street view I can trace the edge of a brick channel. The account describes covers over the drains and extra courses of brick added to the walls.',
    'I would draw the cover with a broken line. To predict flow, I would survey the level of the bed at several points from a common reference height.',
    'The tops of raised walls could slope differently from the bed. A rebuilt stretch, sediment or a blocked outlet might send water a different way.',
  ],
  sixty: [
    [1, 2],
    'The mark for 30 sits by the side of the square. One group along the diagonal is transcribed 1;24,51,10. I supplied the semicolon to mark the units place and commas to separate further sexagesimal digits.',
    'Evaluating the four terms gives about 1.414212963. Its square is about 1.999998305, only 0.000001695 below 2. That makes the group a good candidate for a diagonal-to-side ratio.',
    'Agreement with the geometry supports this placement of the point. The accuracy alone cannot tell us how the scribe obtained the number.',
  ],
  judgment: [
    [1, 2],
    'The upper scene places Hammurabi before the seated god Shamash. In King’s translation, provision 229 describes the death of the householder after a collapse. Provision 232 addresses lost goods and rebuilding.',
    'The image presents royal judgement with divine authority. The text makes the consequences depend on the harm caused, even where the failure of construction is similar.',
    'I would compare a court record or contract with these cases before claiming judges applied them as written.',
  ],
  'oracle-bones': [
    [2],
    'In 15A the charge anticipates a favourable birth. The king interprets the cracks by discussing possible days. The entry under the editors’ label “Verification” reports a girl and a negative judgement.',
    'I would record the birth and the court’s assessment in separate fields. The second tells us about the standards used by the people producing this record.',
    'Nothing in that judgement tells me what Lady Hao felt. A modern editorial heading helps locate a passage but should stay separate from the translated words.',
  ],

  // Era 3
  'royal-road': [
    [1, 2],
    'Herodotus 5.52 lists stages and river crossings, including a ferry crossing of the Tigris. In 8.98 he explains how a rider hands a message to another rider.',
    'My sketch has three riders, two handovers and a ferry. The crossing can delay the message even when a fresh horse waits on the far bank.',
    'I have combined details from different passages. Both come from Herodotus, so their agreement gives me one writer’s account. I would seek a dated dispatch for an actual journey time.',
  ],
  athens: [
    [1, 2],
    'Part 27 credits Pericles with introducing payment for jurors. The writer links the measure to competition with the wealthy Cimon. The Assembly dealt with public decisions, a different activity from hearing cases.',
    'Jury pay could reduce the income someone gave up to serve. That is a hypothesis about participation among people already eligible.',
    'A writer’s explanation of a politician’s motives needs corroboration. Measuring any change in participation would require records of who actually served, ideally on both sides of the change.',
  ],
  ashoka: [
    [1],
    'In edict XIII the ruler describes grief over killing, displacement and separation after the conquest of Kalinga. He also reminds forest communities that he retains the means to punish.',
    'I can imagine an official hearing instructions to exercise restraint. Someone threatened with conquest could reasonably focus on the warning instead.',
    'Both reactions are my reconstructions. The inscription preserves a message authorised by the court. Local testimony or evidence of a later encounter could challenge either reading.',
  ],
  qin: [
    [1, 2],
    'Smithsonian ladle RLS1997.48.827 is Han. In the translation the magistrate of Chang’an orders a measure, the inscription specifies three jin and two liang, and the vessel carries the number nine.',
    'The unit names, workshop and number would let an official compare the ladle with others from the same series. I would keep the original units when recording it.',
    'To test adoption in a Qin market in 221 BCE I would need securely dated local measures, actual measurements and evidence about their use. A later official instrument cannot supply those facts.',
  ],
  aqueduct: [
    [1, 2],
    'The monument guide describes a channel running about 50 km from near Uzès to Nîmes with a mean fall of about 25 cm per kilometre. The bridge crosses the Gardon on one part of that route.',
    'Multiplying 50 by 0.25 gives about 12.5 m. The classroom choice of 12 m predicts 4.8 cm per 200 m, compared with 5 cm at the published mean.',
    'The input figures are rounded. I would measure channel elevations at both ends of the bridge before assigning either average to that particular crossing.',
  ],
  'rome-labour': [
    [2],
    'In RIB 1065, the Latin text gives Regina’s age as 30, identifies her as a Catuvellaunian and describes her as the freedwoman and wife of Barates of Palmyra. The shorter Palmyrene text retains her name and status and expresses grief.',
    'A caption should make clear that these are ways Regina was commemorated. The choice of what to include differs between the two texts.',
    'We cannot assume Regina chose the wording. The lettering invites questions about the maker’s training but cannot tell us the terms of employment.',
  ],
  'maya-time': [
    [2, 3],
    'The final two positions in 0.0.0.17.19 show 17 winals and 19 days. Adding one day completes a group of 20, so the last place returns to zero.',
    'That carry makes 18 winals, enough for one tun. The next date is 0.0.1.0.0. A system that carried at 20 in every position would wrongly display 0.0.0.18.0.',
    'To give a date in another calendar I need an agreed correspondence between the two counts. The carry rule can be checked without deciding on that correspondence.',
  ],
  aksum: [
    [1, 2],
    'The captions pair a gold coin of Endubis, around 270–300 CE, bearing a disc and crescent, with a copper-alloy coin of Joel, around 550–600 CE, bearing crosses. Both are attributed to Aksum.',
    'I would mark the mint inland and Adulis on the coast. An excavated coin at the port could establish presence there by the time its layer formed.',
    'Different rulers, metals and centuries separate the examples. They cannot date the change in symbolism precisely or identify the voyage of either coin.',
  ],

  // Era 4
  baghdad: [
    [2, 1],
    'Section 4 assigns the Syriac De Interpretatione to Hunayn and its Arabic translation to Ishaq. For the Prior Analytics it splits the Syriac work between those two and attributes an Arabic translation to Tayadurus.',
    'I would keep four translation records and allow two people on one record. A single entry for a court library would lose both the shared work and the language changes.',
    'These attributions leave open exactly which exemplar each translator used. Section 3 also cautions against assigning the whole movement to the court library.',
  ],
  monsoon: [
    [2, 1],
    'In the translation of T-S 12.320, Yosef mentions goods sent on Rashmit’s ships, then reports hearing that two ships were lost. He writes from Aden to a partner on the Malabar coast.',
    'I would stop the cargo arrow short of any confirmed delivery and draw the news travelling in the letter towards India. OpenStax describes summer arrivals in India waiting until winter to return.',
    'That seasonal pattern gives a possible delay. Lines 7–9 cannot date the wrecks to a particular monsoon or establish their cause.',
  ],
  song: [
    [1, 2],
    'The American Numismatic Association dates nationalisation to 1023. Richard von Glahn’s summary dates the state takeover to 1024. Both place private paper bills before the change.',
    'My timeline preserves both statements with their authors. One hypothesis is that an order establishing state control came before an office issued its first bills.',
    'The two readings alone cannot establish that sequence. I would look for dates on an order, a register of notes issued and an account recording receipt of one of the notes.',
  ],
  sahel: [
    [1, 2],
    'Mansa Musa passed through Cairo in 1324. Al-Umari arrived later and reports asking an emir who said he met the visitor. A translation and a modern selection stand between that report and me.',
    'A trade map can help explain the availability of gold. The account of how the visitor responded to a demand to bow depends on the informant’s recollection of court protocol.',
    'The map cannot corroborate dialogue. I would look for an independent witness and check whether a second written account merely repeats the emir’s version.',
  ],
  pacific: [
    [2, 1],
    'Finney describes Mau Piailug using the rising points of stars on the 1976 voyage, with help from the Sun, Moon and swell. Thompson describes learning named positions on the horizon and keeping track of the canoe’s movements.',
    'My diagram would put one star’s rising point on the horizon. My spoken account would add what to remember as the star climbs and clouds arrive.',
    'Recognising a persistent swell among changing waves needs practice on the water. The two navigators’ accounts should retain their own names, contexts and routes.',
  ],
  algebra: [
    [2, 1],
    'The proof in Rosen’s translation distributes the ten lengths around four sides. In my drawing I label the central side x and each strip 2½ units wide.',
    'Four missing corners each have area 2½ × 2½. Their total is 25, the same as one corner of side 5 in the two-strip version. Either drawing makes a square of area 39 + 25 = 64.',
    'The letter x and my equation are modern annotations. The proof concerns lengths, so finding a negative root in modern notation would answer a different question.',
  ],
  zimbabwe: [
    [1, 2],
    'At the Great Enclosure, the stone courses fit together without mortar. Imported porcelain found at Great Zimbabwe belongs on a separate label about contact with distant producers.',
    'I would compare the masonry with local building sequences and pottery. Colonial accounts that assigned the walls to outsiders treated the movement of goods as evidence about who could build.',
    'The place a vessel was manufactured does not identify who brought it inland. That uncertainty offers no reason to discount the evidence for local African builders.',
  ],
  plague: [
    [1],
    'In Hooker’s translation, Boccaccio gives a toll of 100,000 people within Florence’s walls between March and July 1348. He then asks who would have believed so many people lived there.',
    'The question makes the scale of loss feel astonishing. I would treat the figure as a claim by the narrator and compare it with dated burial entries for the same months and area.',
    'A parish record might omit burials elsewhere or collapse during the epidemic. A count of entries covering one parish cannot stand for deaths throughout the city.',
  ],

  // Era 5
  printing: [
    [1, 3],
    'The BnF holds volume two of the 1377 Jikji, printed with movable metal type. A complete woodblock edition from 1378 survives in Korea. The Ransom Center places the Gutenberg Bible in Mainz in the mid-1450s.',
    'Printing the same work from blocks a year after using movable type is a counterexample to immediate replacement. A workshop could still have reasons to choose either method.',
    'The survival of one volume cannot tell us the size of the original run. The sequence of dates alone gives no route by which a technique reached Mainz.',
  ],
  melaka: [
    [1, 2],
    'OpenStax describes four trading districts, each with a shahbandar responsible for foreign traders and dues. The account dates the Portuguese takeover to 1511 and Dutch control of the port to 1641.',
    'On an early merchant’s map I would show the official’s function in each district. I would put Portuguese fortifications and the Dutch administrative quarter on a sequence of later maps.',
    'The functions of a port office do not give me its street address. A modern heritage boundary also covers features from different centuries and, in this listing, two cities.',
  ],
  tenochtitlan: [
    [3, 2],
    'On folio 53r, the English version of the Spanish heading names smallpox and locates it after the Spaniards left Mexico. One English rendering of the Nahuatl heading explicitly mentions deaths before naming the illness.',
    'I would put the epidemic before the siege of 1521 and place the making of this manuscript decades later. The headings differ in emphasis even when they refer to the same catastrophe.',
    'The English words also reflect translators’ choices. To argue that a difference came from a particular author I would need to compare the original wording and the editorial history.',
  ],
  exchange: [
    [1, 2],
    'The Linda Hall Library identifies the image as a woodcut from Fuchs’s 1542 herbal, published in Basel. Long leaves extend on both sides of the stalk. I would label the publication place separately from the plant’s American origins.',
    'A line towards Europe can stand for the movement of knowledge about maize. I would draw any particular port of entry with a question mark.',
    'A printed picture does not locate a farm. Dated seed purchases and harvest records across several seasons in one locality would offer a stronger test of repeated cultivation.',
  ],
  atlantic: [
    [2, 3],
    'For a table on West Central Africa in the eighteenth century I would record the region definition and years, then keep estimated embarkations and disembarkations in separate columns. In chapter II Equiano describes being taken with his sister and then separated from her.',
    'A crossing total can document scale. Equiano’s account shows how an individual experienced the loss of a family relationship that the table never asks about.',
    'I would leave unavailable counts blank and record why. Matching this recollection to one voyage would need corroborating dates and identities. A similar route alone would be insufficient.',
  ],
  khipu: [
    [1, 2],
    'On Cleveland 1940.469 I can trace a main cord and groups of hanging cords separated by gaps. The museum identifies cotton and wool. I would draw an uncertain junction with a dotted line.',
    'My transcription would give each pendant a position along its parent cord, alongside knot type and distance. That would let a second reader reconstruct the grouping I saw.',
    'A list of numbers would lose those relationships. Recovering a numerical pattern would still leave open whether the quantities concerned people, goods or some other category.',
  ],
  silver: [
    [1, 2],
    'Barragán Romano distinguishes compulsory turns in the mita from hired work as a minga. She discusses evidence that some of the same workers did both. The Manila account supplies a separate Pacific connection with Acapulco.',
    'I would mark Potosí’s reorganised labour system in the 1570s and the Pacific trade from the late sixteenth century. A link between these cases is possible, with an unverified middle stretch.',
    'A Manila cargo record naming silver need not identify a mine. I would look for a chain of mint, shipping and customs records before tracing one consignment.',
  ],
  charts: [
    [1, 2],
    'On Vellum 12 the fleurs-de-lis indicate north to the right. Eleven roses form a ring around Sicily. The catalogue gives an approximate date around 1550.',
    'For a navigator I would emphasise the direction signs and coastal names. For a curator I would record the orientation, approximate date, material and shelf mark so another reader can locate this sheet.',
    'My two labels serve different readers. The presence of navigational information alone cannot prove the surviving chart went to sea.',
  ],

  // Era 6
  steam: [
    [1],
    'The Science Museum account describes a conflict. Steam condenses best against a cool surface, while incoming steam loses useful heat to a cold working cylinder.',
    'I would shade the old cylinder first hot, then cold, then hot again. In the second drawing I would keep the cylinder hot and send the exhaust to a separate cold vessel. Less metal has to be reheated each cycle.',
    'A drawing of one cycle cannot predict a factory’s coal bill. I would ask for fuel per hour, operating hours and output before and after the change.',
  ],
  haiti: [
    [2, 1],
    'In the Admiralty translation, Dessalines calls on assembled generals at Gonaïves to pledge independence from France. Their oath invokes future generations and a wider world. This English copy survives in British naval records, ADM 1/254.',
    'My timeline places the 1791 uprising and the French abolition decree of 1794 before the declaration of 1 January 1804. The sequence helps explain why abolition and independence need separate entries.',
    'A list of military leaders leaves out the many women, labourers and rank-and-file participants who sustained the struggle. The copied text cannot tell me how they received it.',
  ],
  cotton: [
    [2, 3],
    'In the inspector’s report the boys describe Friday at 6 am through Saturday at 4 pm. They mention meals and another hour off. The inspector records questioning them and checking the time book.',
    'I get 18 hours before midnight plus 16 after it. The 34-hour span includes breaks. Subtracting the known hour leaves 33 hours before accounting for meals.',
    'The transcript does not give the length of every meal. I would report the interval and that uncertainty, then sample other mills before making a claim about enforcement across Britain.',
  ],
  'railway-time': [
    [2, 3],
    'The Potter dial catalogue places the railway recommendation in 1847 and Exeter’s adoption in November 1852. Greenwich gave a public signal when the ball began to fall at 1 pm.',
    'I would compare both watches with the same signal on several days. A growing gap suggests a rate difference. A stable gap is consistent with two local conventions.',
    'A badly set watch can also keep a constant offset. A dial label or station instruction would help identify the intended convention.',
  ],
  frontier: [
    [2, 3],
    'The museum discusses resistance around Prospect and Toongabbie alongside colonial accounts of losses. The City of Sydney describes a park built in 1993 on Eveleigh Street in Redfern and named for Pemulwuy.',
    'My map would use one symbol for a documented act of resistance and a second dated symbol for commemoration. The park name records a later choice about public memory.',
    'A colonial property boundary cannot describe all the routes to food and water, obligations to Country or relationships disrupted by occupation. I would seek accounts from the communities involved.',
  ],
  loom: [
    [2, 1],
    'The catalogue identifies ten sets of cards for a model ribbon loom by James Heywood. The museum account starts with a pattern on a grid and explains how a square becomes a hole or a solid position.',
    'I would draw a line from one square to a position on a card, a selector and a warp thread. I would label drawing, cutting and setting up the loom as distinct tasks.',
    'A box of cards cannot identify everyone who performed those tasks. The lab reduces a row to eight choices and omits the full system of hooks, cords and tension.',
  ],
  lovelace: [
    [2, 1],
    'Just after the Bernoulli diagram in Note G, Lovelace says the first operation multiplies 2 by n. Three receiving cards send the same result to columns V4, V5 and V6.',
    'With n = 4 my trace reads 8, 8, 8 in those columns. I would keep the input columns unchanged. Later operations can then use the copies separately.',
    'A paper trace checks the specified data movement. Demonstrating that physical cards and gearing carry it out reliably would require a working implementation.',
  ],
  'rail-workers': [
    [1, 2, 3],
    'The 1869 ceremony and the July 1866 payroll in Yu’s figure 7 record different moments. A descendant’s account connects Mock Chuck with work that could be paid through a crew leader.',
    'I would keep ceremony attendance, payroll entries and family identifications in separate columns. Counting names from any one column would miss some workers.',
    'The National Park Service also describes pressure on Indigenous access to resources. A payroll for construction cannot measure the loss of access to water or hunting grounds.',
  ],

  // Era 7
  telegraph: [
    [1, 2],
    'The Library of Congress identifies mcc.019 as the Washington outgoing tape. The same transmission made an incoming record in Baltimore. Vail’s reply created an outgoing tape there and an incoming one in Washington.',
    'I would draw two arrows with a recording point at each end. The catalogue separately attributes the choice of words and the ink tracing to Annie Ellsworth. The ink lies over Morse’s pencil.',
    'A timing rule can describe intervals in a code. The later international recommendation cannot identify a handwriting sample or establish which conventions governed the 1844 line.',
  ],
  'total-war': [
    [2, 3],
    'The July 1915 procession called for opportunities to do war work. The parliamentary rules of 1918 imposed a minimum age of 30 for women along with further qualifications.',
    'A 28-year-old woman earning wages in a munitions factory would miss the age threshold. For a 31-year-old I would still check the registration qualifications, including those involving property.',
    'A photograph can establish that a demand was made publicly. It cannot tell me which participants obtained work or appeared on an electoral register.',
  ],
  broadcast: [
    [1],
    'The museum reports 19,594 licences in Britain at the end of 1922 and 5,262,850 ten years later. My data column would be labelled licences.',
    'Ten fictional licensed sets could have ten people listening separately or twenty people gathered around two sets while eight stood idle. The second scenario has twice as many listeners.',
    'For one broadcast I would ask who was present, who actually listened, where and for how long. I would check for people listening outside their own households.',
  ],
  'salt-march': [
    [1, 2],
    'The marchers reached Dandi on 5 April 1930. Gandhi broke the salt law there on 6 April. Karlekar locates a familiar photograph of him collecting salt at Bhimrad on 9 April.',
    'I would plot those as separate dated events. I would add a marker at Chowpatty in Bombay for actions organised by women, with a different symbol from the route of the march.',
    'A caption about a gesture at one beach cannot date a similar gesture at another. A map ending at Dandi would hide the initiative of organisers elsewhere.',
  ],
  deportations: [
    [1],
    'The US Holocaust Memorial Museum describes German authorities coordinating forced deportations. SS and police personnel, civil officials and railway staff had different responsibilities. Officials used language such as “resettlement” to disguise transport to killing centres.',
    'I would name the people and institutions carrying out persecution when explaining an administrative term. Treating it as an ordinary change of residence would repeat the deception.',
    'The overview establishes a wider pattern. It cannot tell me what one person knew or experienced. I would leave that question open without an appropriate individual account.',
  ],
  census: [
    [2, 1],
    'A identifies the dwelling in visit order. For three families of two, two and three people, the first schedule records B = 3 families and C = 7 people. B on the next two schedules takes an X. C is answered only once.',
    'For a hypothetical total I would count the first C once, then check it against 2 + 2 + 3 from the family schedules. I would preserve each original mark.',
    'Copying C onto every schedule and summing gives 21. Dropping a lodger before punching gives too few. A circuit can count every hole correctly in either flawed dataset.',
  ],
  voting: [
    [1, 2],
    'The Nineteenth Amendment bars restrictions on citizens’ voting rights based on sex. In September 1920 Mary McLeod Bethune organised registration for Black women in Florida despite Ku Klux Klan threats.',
    'I would draw separate stages for legal protection, reaching the office, registering and casting a ballot. Intimidation could prevent someone from reaching even the second stage.',
    'The register records successful entries. A dated letter, complaint or interview describing a thwarted attempt might reveal an experience absent from that list.',
  ],
  photograph: [
    [2, 1],
    'The Library of Congress distinguishes versions 1 and 1a by the treatment of a thumb near the foreground. In the wider exposure the shelter occupies more of the frame and the figures have a different relationship to the camera.',
    'I would give the two versions one exposure identifier with a separate field for retouching. A change of viewpoint belongs to another exposure.',
    'The library assigned negative numbers later. Their order cannot tell me whether the photographer stepped closer or farther away between these particular views.',
  ],

  // Era 8
  programming: [
    [2, 3],
    'Bartik recalls the early ENIAC team mapping a trajectory calculation onto switches, cables and available units. The Manchester Baby demonstration of 21 June 1948 ran a sequence of 17 instructions held in electronic memory.',
    'I would draw settings and connections on the first diagram and instruction locations alongside the data in the second. Storing instructions changed how the procedure could be replaced.',
    'Both still needed someone to choose the steps and check intermediate results. These examples concern particular configurations and dates. They cannot describe every later modification.',
  ],
  bandung: [
    [2, 1, 3],
    'In section A.2 the delegates propose accepting trainees and providing demonstration equipment. These are two different kinds of technical cooperation. The US account gives more space to diplomatic alignments.',
    'I would follow the training proposal through application files, institutional agreements and enrolment records. I would follow equipment through procurement and delivery records.',
    'An announcement does not show that either promise was fulfilled. A shipment record alone would also leave open who learned to operate or maintain the equipment.',
  ],
  chips: [
    [1, 2],
    'Kilby demonstrated a circuit on germanium with fine wire connections in September 1958. Noyce’s design used surface connections on silicon. His filing dates to July 1959 and the Fairchild team’s working devices to 1960.',
    'I would put Kilby’s demonstration in a prototype column and Noyce’s filing in a legal record column. Both designs address integration, but their solutions for making connections differ.',
    'A claim of “first chip” hides the choice of criterion. Neither a patent application nor one functioning sample establishes the date of economical mass production.',
  ],
  internet: [
    [2, 1],
    'RFC 801 lists a target of November 1982 for completing the last conversion from NCP and January 1983 for full TCP service. The Internet Society later describes the transition on 1 January 1983.',
    'I would plot the planned conversion and the service change separately. A machine could have supported TCP for months before the older service was withdrawn.',
    'For a particular host I would seek a dated operator log or a record of a successful exchange. A network-wide date alone cannot show whether that machine was reachable.',
  ],
  web: [
    [1, 2],
    'In the proposal’s discussion of trees, a person or project can belong in more than one place. I drew two laboratory groups with one shared project, keeping a single project record.',
    'In the tree I had to choose a parent or repeat the entry. Links let both groups refer to the same record. CERN’s later history adds the work of implementing a server and browser.',
    'A link can remain in a page when its destination has moved or disappeared. I would test retrieval before treating a drawn link as evidence that a document remains available.',
  ],
  apollo: [
    [1, 2],
    'In the Journal transcript Armstrong reports an alarm at 102:38:26, gives code 1202 at 102:38:30 and hears Duke clear the crew to continue at 102:38:53. The editor also notes a different time in the mission report.',
    'I would time the exchange using one transcript clock. Martin’s 1994 account explains the overloaded task queues and why priority mattered. His team still had to investigate the cause.',
    'The 27 seconds between the first and last lines cannot tell me when each controller understood the problem. I would keep bracketed explanations separate from the radio conversation.',
  ],
  evaluation: [
    [1, 2],
    'Table 4 gives IBM’s overall error as 12.1%. Under the authors’ categories, the rates are 34.7% for darker females and 0.3% for lighter males.',
    'Subtracting gives 34.4 percentage points. To compare two releases I would keep the images, labels, denominator, treatment of missing outputs and evaluation procedure fixed. I would record the dates and versions too.',
    'This is a comparison within a particular benchmark. A changed score cannot establish the reason for a change, current performance in another setting or whether the task is appropriate.',
  ],
  energy: [
    [1, 2],
    'The IEA’s 2025 report gives about 415 TWh globally in 2024 and projects about 945 TWh for 2030. The 2024 Berkeley Lab report estimates 176 TWh for the US in 2023. Its figure 5.5 extends scenarios to 2028.',
    'I would draw a boundary after 2024 for the global series and after 2023 for the US series. I would include cooling and other facility loads alongside computing equipment when comparing totals.',
    'Dividing 176 by 945 mixes territories, years and scenarios. A defensible US share would need the same year, compatible definitions and a global total measured or modelled on the same basis.',
  ],
}
