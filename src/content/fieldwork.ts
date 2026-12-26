/** Each investigation leads to a return visit with a second lesson.
 * The final entry gives a check for the student's own draft. */
export type Assignment = [investigation: string, relatedLesson: string, reflection: string]

export const fieldwork: Record<string, Assignment> = {
  // 1 · Human origins
  'reading-traces': [
    'Choose one object pictured by the Smithsonian. Sketch its outline and label three features before reading the caption. Use a second colour to add what the caption tells you. Mark the one thing the picture alone could never establish.',
    'photograph',
    'A crop can show texture more clearly while hiding scale or neighbouring evidence. A strong label identifies one specific loss and explains why the loss changes a claim.',
  ],
  'deep-time': [
    'Compare the label “about 300,000 years ago” with the flint study’s weighted average. Record the measured material, the event dated, the reported uncertainty and one condition for transferring that age to a fossil. Which of those four facts disappears on the label?',
    'maya-time',
    'A duration of 360 days gives no starting date. “Years ago” also needs a reference year. Preserve the original expression even after conversion so another reader can check it.',
  ],
  mobility: [
    'Plot Al Wusta and a second find named in the migration reading. Use dots for reported finds, dashes for possible routes and a different symbol for evidence of water. Which part of your route could change without contradicting either find?',
    'pacific',
    'An object at the destination supports contact more readily than it identifies a route, crew, direction or technique. Give an example of independent evidence for one of those extra claims.',
  ],
  foragers: [
    'Read how the Border Cave team identified the plant remains. Make a table with separate rows for gathering, carrying, heating and eating. Match each activity to a trace in the report or mark it as inferred. Where might a stone-tool inventory miss a step?',
    'rome-labour',
    'Decay is a physical filter. A dedication also reflects a choice about whom to credit. A missing name or fibre leaves uncertainty about participation.',
  ],
  farming: [
    'Use the study’s abstract to compare two regions of Southwest Asia. Record the evidence for cultivating wild cereals separately from the evidence for domesticated plants. Where would a single “start of farming” date hide a difference?',
    'clay-accounts',
    'Counting a seed allocation as an ordinary meal can make today’s ledger balance while placing next season at risk. Show the old entry, reason, authority and revised balance.',
  ],
  ochre: [
    'Look at the Blombos object before reading its interpretation. Trace a small cluster of marks, record where lines intersect and write one question about their sequence. Does the catalogue settle it?',
    'khipu',
    'A drawing can lose depth, colour, twist, spacing or damage. A pattern can be intentional even when its meaning remains open.',
  ],
  rooftops: [
    'Use the excavation team’s guide to draw a row of adjacent houses and a side view of one entry route. Distinguish traces of the outer walls from the reconstructed path of a person. Where would you look for evidence that a route was shared?',
    'indus',
    'The plan constrains access and flow. Rules for paying, entering or scheduling repairs require additional evidence. A shared structure can work under more than one arrangement.',
  ],
  settlement: [
    'Read “The First Urban Societies”. Apply two definitions of city to one named settlement. Classify the proposed causes as background conditions, immediate triggers or reinforcing effects. Use the causation diagrams to question one arrow.',
    'uruk',
    'The later building cannot cause the earlier workshop to open. It might help an existing craft expand, or it might replace an older store that left fewer traces.',
  ],
  // 2 · The first cities
  uruk: [
    'Compare the explanation of work at Uruk with the residue study from Shakhi Kora. Put site, object, surviving trace and proposed use in separate columns. Which inference could travel between the two sites and which needs a local test?',
    'giza',
    'Storage capacity, occupation layers and short-lived camps answer different questions. Explain which proposed trace could be produced by either pattern.',
  ],
  'clay-accounts': [
    'Read the Met catalogue and inspect the tablet in the visual archive. Separate visible marks from the suggested commodities and the direction of transfer. Now design a spreadsheet that preserves a confident reading of one field and uncertainty in another.',
    'census',
    'Store the value separately from the reason it is missing. Keep a link to the original record. Counts by category depend on which reasons enter the denominator.',
  ],
  nile: [
    'Find the discussion of the measurements on the Palermo Stone. Make two columns for what survives and what the author proposes it means. Then use the Nile map to mark two locations where you would want a local observation before estimating a harvest.',
    'monsoon',
    'A reserve can buy time. Waiting for a report can also cost a sailing season. Explain how the cost of delay depends on the next opportunity to act.',
  ],
  giza: [
    'Trace the journey of a cargo in Merer’s journal. Mark the papyrus findspot with a different symbol. Compare this journey with the excavators’ plan of the settlement at Giza. Where does evidence about transport end and a reconstruction of on-site work begin?',
    'rail-workers',
    'Throughput could rise with additional crews, equipment or longer shifts. A source about workloads or injuries bears on a different claim. State where a comparison across centuries breaks down.',
  ],
  indus: [
    'Inspect the street drain in the photograph. Sketch one course of bricks and use the description to reconstruct what once lay above it. Draw an arrow for the flow you predict. What measurements could test that direction? Which repairs might change it?',
    'aqueduct',
    'Slope must be tested along the route. A working house outlet can still fail at a downstream obstruction. An inlet can fail before water reaches the neighbourhood.',
  ],
  sixty: [
    'Sketch the square on YBC 7289. Use the transcription to locate the factor 1;24,51,10. Evaluate 1 + 24/60 + 51/3600 + 10/216000, square the result and compare it with 2. Label the punctuation you supplied.',
    'maya-time',
    'A test around 18 winals exposes an assumption that every Maya unit uses a factor of twenty. For base sixty, test both a carry and the location of the fractional boundary.',
  ],
  judgment: [
    'Compare the image at the top of the Louvre stele with provisions 229 and 232 in translation. Describe a form of authority communicated by the image and a distinction made by the provisions. What evidence could show how a court acted in practice?',
    'ashoka',
    'A proclamation can show what a ruler wished to communicate. Disputes, correspondence or local practice are needed to study who followed the message.',
  ],
  'oracle-bones': [
    'In the translated inscription 15A about Lady Hao, label the charge, the king’s prediction and the reported outcome. Separate the description of the birth from its evaluation. Whose voice is missing? Identify one label the modern editors have supplied.',
    'evaluation',
    'One table describes who enters the sample and who is missing. The second gives outcomes within each observed group. An accurate calculation on recorded cases can still hide selection.',
  ],
  // 3 · Classical empires
  'royal-road': [
    'Read Herodotus 5.52 and 8.98. List what comes from the route description and what comes from the courier story. Sketch two handovers and a river crossing. Why do two passages here still count as one author’s testimony?',
    'internet',
    'A fast second message may need to wait for a missing instruction. Sequence numbers can help a receiver recognise the gap. A historical relay requires its own evidence about identification and ordering.',
  ],
  athens: [
    'Find the passage on Pericles and jury pay in part 27 of the Athenian Constitution. Which institution is being described? Compare the textbook account of the Assembly. Separate eligibility, actual participation and what this later author thought motivated the change.',
    'voting',
    'A rising share among eligible participants can coincide with fewer people being eligible. Keep the year, place, eligibility rule and denominator beside the percentage.',
  ],
  ashoka: [
    'Read edict XIII, especially the passages on Kalinga and the forest communities. Paraphrase an expression of remorse and a warning. How might each sound to a court official and to a community facing conquest? Keep your imagined responses separate from the text.',
    'broadcast',
    'An inscription surviving or a signal reaching a district establishes a possibility. Responses from listeners or local changes can add evidence, though neither proves universal agreement.',
  ],
  qin: [
    'Read the translated inscription on the Han ladle. Give the object’s dynasty, the authority named and what the measure was supposed to do. Draft a second label explaining which evidence you would still need from a Qin market in 221 BCE.',
    'railway-time',
    'An older convention may persist locally after a decree. A record with a unit, location, date and stated version allows more reliable comparison than a number plus a national date.',
  ],
  aqueduct: [
    'Find the endpoints and mean gradient on the monument page. Sketch a river crossing in profile. Label the whole route and the shorter bridge separately. Compare the implied total drop with the rounded 12 m used in the lab. Which inputs limit your precision?',
    'indus',
    'Halving the fall halves the mean grade. Endpoint heights alone hide local rises, silt and changes of section. Measure intermediate elevations against the same datum and state the units.',
  ],
  'rome-labour': [
    'Read the edition of Regina’s inscription, RIB 1065. List what the Latin text tells you about Regina and Barates. Compare it with the shorter Palmyrene text. Write a caption that leaves room for the perspectives of Regina and the unnamed maker.',
    'cotton',
    'Name the documented labour relationship and its location. A general history of coercion cannot identify the legal status of every person who handled a particular object.',
  ],
  'maya-time': [
    'Compare two consecutive Long Count dates in the Smithsonian converter or work on paper from 0.0.0.17.19 to the following day. Transcribe the fields that change. Which rule triggers the second carry? What extra information would turn the result into a CE date?',
    'railway-time',
    'An original sequence or local clock reading can depend on a convention. A conversion should be reversible enough to audit, including the reference used and its limits.',
  ],
  aksum: [
    'Compare two coin illustrations and record the metal, date, ruler where identified and symbols. Mark the mint and the port of Adulis separately on a sketch. Which part of a proposed journey could a findspot establish? What would still be uncertain?',
    'zimbabwe',
    'Local discovery supports the movement of an object. Identifying the specific route, intermediaries or political control needs additional finds, dates or records.',
  ],
  // 4 · Medieval networks
  baghdad: [
    'In section 4 of the Stanford essay, find De Interpretatione and the Prior Analytics. Build separate records for work, translator, language and uncertainty. Compare your records with an account focused on the House of Wisdom. Which connections disappear?',
    'lovelace',
    'Translation and commentary may require choices that change how a reader can use an idea. Identify one such choice without claiming that every later use came from one intermediary.',
  ],
  monsoon: [
    'Read lines 7–9 in the English translation of T-S 12.320. Draw one arrow for goods and another for news of a loss. Mark the seasonal wait described in the regional reading. Which part of your diagram is an inference about the season?',
    'steam',
    'A late departure, refuelling stop or missing berth can erase a speed advantage. Identify which constraint changes and which supporting infrastructure remains necessary.',
  ],
  song: [
    'Copy the date and the action described by each author for the move to state issue. Create a two-entry timeline that preserves both claims. What contemporary record would distinguish authorisation from circulation? Label any proposed reconciliation as a hypothesis.',
    'silver',
    'A coin may retain valued material but still require testing. A paper claim may depend on redemption or continued acceptance. State whose confidence matters in each step.',
  ],
  sahel: [
    'Read the opening of al-Umari’s account. Diagram the chain from the Cairo visit to an informant, the author, the translators and you. Compare one claim with a trade map. Which detail depends most on what an informant remembered?',
    'royal-road',
    'A three-day delay at the well can produce a tie. Cost, safety, load, relay support and the chance of a closure can differentiate routes with the same travel time.',
  ],
  pacific: [
    'Compare one heading cue in Finney’s voyage account with the way Nainoa Thompson describes learning to navigate. Make a diagram and then give an oral explanation without the diagram. What would need demonstration aboard a canoe?',
    'charts',
    'Both representations depend on observation and learned conventions. A diagram may preserve a bearing while omitting the timing, viewpoint and local experience needed to apply it.',
  ],
  algebra: [
    'Find the four strips in the translated proof or in figures 1–3 of the MacTutor biography. Draw the construction and compare it with the two-strip exercise. Mark which operations appear in the text, which are your drawings and which symbols you added.',
    'programming',
    'A procedure can be precise in prose. Machine execution additionally requires a representation, a way to supply values and a defined response when a value falls outside the allowed range.',
  ],
  zimbabwe: [
    'Compare the Great Enclosure with a piece of imported porcelain or a bead. Write one caption about masonry and one about exchange. Why would a claim about the builders need evidence beyond a traded object? Include the effect of a colonial interpretation.',
    'giza',
    'Possessing imported goods establishes contact. Local building sequences, tool marks, material sources and settlement history bear more directly on construction.',
  ],
  plague: [
    'Read the final paragraph of Boccaccio’s plague account. Record the number, months, geographical boundary and his next question. What is this passage trying to make the reader feel? Name one independent record with a comparable unit and period.',
    'census',
    'A fall in entries can reflect deaths, movement, exemptions, changing boundaries or lost pages. Look for overlapping years with stable definitions and an independent series.',
  ],
  // 5 · Oceans and encounters
  printing: [
    'Use the BnF entry for Jikji. Record the date, technique and surviving portion of the 1377 and 1378 editions. Which evidence challenges a story in which movable type immediately replaces blocks? Compare the dates with the Gutenberg Bible.',
    'web',
    'An amended source file or new setting changes future copies. Existing impressions, local downloads and cached pages may persist. Describe how readers would identify the version they hold.',
  ],
  melaka: [
    'Find the shahbandars in the sultanate account. Draw one map for a merchant seeking a port official before 1511 and a second for a visitor using the heritage record. Mark the dates of two features that cannot safely be placed on both maps.',
    'monsoon',
    'Duration of a stop alone is ambiguous. Repeated exchanges, storage, repair records or descriptions of merchants staying through the season could help distinguish motives.',
  ],
  tenochtitlan: [
    'Open Book 12, folio 53r. Compare the English renderings of the Nahuatl and Spanish headings for chapter 29. Who is named and how is the illness described? Then place the epidemic on a timeline with the later siege. Keep the manuscript date distinct.',
    'rooftops',
    'A connected path can be politically inaccessible. Control, provisions, violence and choices by local groups determine who can actually use it. The much earlier roof model illustrates a method, far removed from the events.',
  ],
  exchange: [
    'Inspect the maize woodcut in Fuchs’s herbal. Record the book’s place and date, then a detail of the plant. Use the Atlantic reading to sketch the history behind it. Mark which places are documented and which are possible stops. What would show repeated cultivation?',
    'farming',
    'People may adopt a crop for different purposes or combine it with local practices. Tools, labour, authority and environmental conditions affect outcomes. A first arrival supplies no adoption rate.',
  ],
  atlantic: [
    'For one region and period in SlaveVoyages, distinguish embarkations, disembarkations and estimates. If the table is unavailable, sketch those fields without filling in numbers. Read the opening of Equiano’s chapter II. What relationship does a row fail to record?',
    'photograph',
    'Explain why the source was selected, keep its creator and context visible, and avoid implying that one life stands for every person in an estimate. Use only testimony with clear provenance and permission for the proposed use.',
  ],
  khipu: [
    'Use object 1940.469 to sketch attachment order and spacing. Separate visible features, information from the catalogue and proposed interpretations. If a cord disappears behind another, record the uncertainty. What would a list of numerical values lose?',
    'loom',
    'For the model loom, rows have an explicit playback rule. A particular khipu can preserve several kinds of relationships. An orderly structure alone cannot establish that it ran as a mechanical program.',
  ],
  silver: [
    'Use the Potosí study to distinguish drafted and hired work. Next sketch a route from a mine to a possible market in Asia using the Manila account. Give each connection a date range and confidence level. Where does evidence for a particular shipment run out?',
    'chips',
    'A final production mark can identify one stage. Mixed batches, recycling and several intermediaries weaken origin claims. Include an evidence gap alongside the route you propose.',
  ],
  charts: [
    'Open Vellum 12 or its description in the Library of Congress guide. Determine where north lies. Sketch the roses around Sicily and mark a short coastal stretch. Write separate labels for a navigator and a curator. Why might they describe different details?',
    'royal-road',
    'A network makes connectivity easy to inspect. Its edges can suppress bearing, changing conditions and the distinction between a drawn relation and an observed journey.',
  ],
  // 6 · The industrial age
  steam: [
    'Use the museum account to draw a cycle before and after adding a separate condenser. Mark where heat enters and leaves in different colours. Explain which technical problem the design addresses and which question about factory use it leaves open.',
    'energy',
    'A 25% reduction per job combined with twice as many jobs gives 150% of the initial total under constant overhead. Explain how utilisation, manufacturing or fuel supply could change the result.',
  ],
  haiti: [
    'Read the opening and signatures in the Admiralty translation of the declaration. Identify who pledges what, to whom, and where this copy was preserved. Place the 1791 uprising and 1794 decree beside the document. Which participants are absent from the signatures?',
    'salt-march',
    'Keep the agency of enslaved and formerly enslaved revolutionaries visible. Armed revolution against slavery and organised civil disobedience against colonial law occurred under distinct forms of power.',
  ],
  cotton: [
    'Read source 1 and its transcript in the National Archives packet. Draw the interval from Friday morning to Saturday afternoon. Which breaks have a known duration? Separate the boys’ reported words, the inspector’s actions and your calculation. Could one report measure national compliance?',
    'loom',
    'Time saved during weaving may shift effort into card production, maintenance or increased demand for raw cotton. Keep upstream coerced labour visible when defining the boundary of a productivity measure.',
  ],
  'railway-time': [
    'Look for the 1847 recommendation and the date given for Exeter in the clock catalogue. Draw a chain from the Greenwich time ball to two watches. How could you tell whether a difference came from a rate error or an intentional local offset?',
    'telegraph',
    'Check local standards, clock drift and transcription errors before interpreting a time difference. A shared reference reduces one ambiguity while signalling and recording delays remain.',
  ],
  frontier: [
    'Find Prospect or Toongabbie in both records. Identify one colonial description and a modern act of commemoration. Design a legend that distinguishes a place where resistance occurred from a place where it is remembered. What relationships to Country does a property map omit?',
    'rail-workers',
    'A property survey and a transport map may both obscure existing relationships to land. Preserve the distinct communities, histories of resistance and legal settings in your captions.',
  ],
  loom: [
    'Compare James Heywood’s card sets with the museum explanation of the loom. Draw the path from a design to a lifted thread. Label the parts you can see on the model, the roles you infer and the features simplified in Epoch’s eight-column lab.',
    'lovelace',
    'A repeating pattern can be specified in advance. Calculating with earlier results requires representing values, selecting operations and storing or transmitting intermediate values. Name one place where the analogy fails.',
  ],
  lovelace: [
    'Open Note G and find the diagram for the numbers of Bernoulli. Follow one numbered operation from its inputs to a stored result. If the image is unavailable, use the surrounding account of repeated operations. Which parts describe a plan and which would require a running machine to test?',
    'programming',
    'A trace can show that a particular interpretation computes a result. It leaves hardware timing, reliability and execution untested. Identify which line you changed and why.',
  ],
  'rail-workers': [
    'Compare the 1869 commemoration with figure 7 in Connie Young Yu’s essay. What does the family account add to the payroll? Use the park history to name one consequence for Indigenous peoples that a ceremony photograph or payroll would miss.',
    'photograph',
    'Attendance, invitation, camera position and editorial selection all shape the frame. A payroll, letter or organised protest might tell a different story. Describe one limitation of that second source too.',
  ],
  // 7 · An age of signals
  telegraph: [
    'Use the Library of Congress item description to reconstruct the four tapes. Label direction, recording location and people involved. If the catalogue is unavailable, start with the lesson and mark which claims you still need to verify. Could a later timing standard identify the handwriting?',
    'internet',
    'A telegraph receiver needs the timing boundary. A receiver reconstructing a sequence needs the order and boundaries defined by the protocol. The lab uses international timing, which differs from historical American Morse practice.',
  ],
  'total-war': [
    'Find the July 1915 procession and the 1918 franchise change in the museum timeline. Compare what each event established. Which wage earners might have been eligible to work but ineligible to vote? Mark what you need to know beyond a person’s job.',
    'cotton',
    'The same unit can conceal changes in hours, purchasing power or the definition of a worker. A strong answer explains what is counted and identifies a specific missing group.',
  ],
  broadcast: [
    'Locate the two British licence counts in the museum article. Record date, unit and location. Sketch two different listening patterns that fit the same totals. What would you ask a household about a particular programme before counting it as part of an audience?',
    'web',
    'A receiver may serve a group. A single page visit may trigger several requests, or a cached copy may serve a reader without a fresh request. Use a second measure to estimate people.',
  ],
  'salt-march': [
    'Use the chronology to separate arrival at Dandi from the breaking of the salt law. Compare the Dandi and Bhimrad captions in Karlekar’s essay. Add a separate location for women’s organising in Bombay. What story would a route ending at Dandi miss?',
    'ashoka',
    'Reception can be traced through local reporting, correspondence, criticism or changes in behaviour. The existence of a route for a message establishes neither agreement nor a single interpretation.',
  ],
  deportations: [
    'Use the opening points of the museum overview to identify who ordered and carried out deportations and what “resettlement” concealed. Write in your own words. The overview is sufficient. You may skip the testimony and all images.',
    'census',
    'Identify who imposed the label, under what power and for what purpose. Distinguish administrative wording from lived experience. Avoid equating unlike events or inventing a survivor’s voice to fill a gap.',
  ],
  census: [
    'Read dwelling inquiries A, B and C in the enumerator instructions. Draw a dwelling with three families and seven people. Where does each total belong? Trace one number from the original schedule to a hypothetical count. Identify two ways a correct circuit could still produce a misleading table.',
    'clay-accounts',
    'A total can constrain a missing entry when the accounting relationship is established. Mark reconstructions separately, preserve the damaged original and record who made the inference.',
  ],
  voting: [
    'Compare the amendment’s wording with the account of Bethune’s September 1920 registration drive. Name one protection in the constitutional text and one barrier in Florida. What evidence beyond a list of registered voters could reveal an unsuccessful attempt to register?',
    'athens',
    'Law, registration, actual access and recorded turnout answer different questions. Avoid treating ancient citizenship and modern constitutional rights as equivalent categories.',
  ],
  photograph: [
    'First compare versions 1 and 1a in the Library of Congress guide. Then compare the two exposures in the visual archive. Describe one change made after exposure and one difference in the camera’s viewpoint. Which question about sequence do the negative numbers leave open?',
    'reading-traces',
    'A sequence can reveal selection and context. A group of flakes can support a shared origin. Neither makes every motive, experience or sequence of decisions directly observable.',
  ],
  // 8 · The digital world
  programming: [
    'Read Bartik’s interview on setting switches and fitting the trajectory problem to the machine. Compare the Manchester account of a program held in memory. Draw where the instructions resided in each example. Which decisions still required programmers?',
    'loom',
    'A version of the instructions needs its input and the conventions of the machine. The initial state, card order or setup may matter as much as the changed instruction.',
  ],
  bandung: [
    'Mark two promises in section A.2 of the Bandung communiqué. Compare the US diplomatic history and the account of non-alignment. Which promise receives less attention in the summaries? Name a record that would show implementation after the meeting.',
    'chips',
    'Funding, spare parts, technical knowledge and supplier relationships can outlast an agreement. Label the procurement case as a modern exercise. It does not establish what any delegate proposed at Bandung.',
  ],
  chips: [
    'Compare Kilby’s demonstrator and Noyce’s design. Put substrate, connections, demonstration date, filing date and evidence of manufacture in separate columns. Mark unknowns. Which one-word claim of “first” would collapse two different engineering achievements?',
    'steam',
    'A lower cost per successful unit can coexist with a higher initial outlay. Say whether you compare units fabricated, units that pass inspection or useful work delivered.',
  ],
  internet: [
    'Read the deadline and milestones in RFC 801. Compare them with the Internet Society’s retrospective account of the transition. Mark a proposed action, a reported outcome and a question requiring evidence from an individual host. Why can a deadline alone tell you little about compliance?',
    'monsoon',
    'A model retry has a stated trigger and another transmission opportunity. A ship may wait on a seasonal constraint, crew or cargo. Use the analogy to compare delay, then name its limit.',
  ],
  web: [
    'Find the discussion of trees in the 1989 proposal. Draw one project with two collaborators, first as a tree and then as a set of links. Compare your drawing with CERN’s later history. Which problem did the link solve and which dependency did it leave?',
    'printing',
    'The reader preserves prose, links and exercises while omitting the live model. File formats, outside references and unrecorded revisions create different preservation problems from a missing printed sheet.',
  ],
  apollo: [
    'Start at 102:38:26 in NASA’s transcript. Make separate columns for spoken words, later annotations and the programmer’s 1994 account. Mark the decision to continue. Which facts that explain the alarm became available only after that exchange?',
    'railway-time',
    'Use a shared event visible in both series as a reference. Record clock offsets and reporting delays separately. If two intervals overlap, the available resolution may leave their order uncertain.',
  ],
  evaluation: [
    'In table 4, select one classifier and compare its overall and subgroup error rates. Recalculate a difference in percentage points. Then read the follow-up abstract. What would you have to hold constant to compare two releases of a service over time?',
    'oracle-bones',
    'Reweighting changes the contribution of the observed groups. It cannot recover missing cases or validate the labels used. Keep the study’s task, date and choice of categories attached to the claim.',
  ],
  energy: [
    'Compare the IEA equipment chart with figure 5.5 of the US report. Label the geography, publication year, units, equipment boundary and first projected year for each. Explain why a global forecast and an earlier national estimate cannot establish a present-day share.',
    'cotton',
    'A careful comparison follows what the accounting system includes and excludes. Preserve the different historical conditions of labour. A common diagram is a tool for asking questions, without making the two systems morally or technically equivalent.',
  ],
}
