import { eras, getLesson } from './index.ts'

interface ProjectGuide {
  title: string
  /** Lesson ID and one-based source number for each work used in the example. */
  sources: [string, number][]
  case: string
  task: string
  draft: string
  objection: string
  check: string
  revision: string
}

const guides: Record<string, ProjectGuide> = {
  origins: {
    title: 'What survives a meal?',
    sources: [
      ['reading-traces', 4],
      ['foragers', 3],
    ],
    case: 'A museum wants to show how people prepared food. At Gona in Ethiopia, excavators found a core and flakes in a layer beside an ancient river. At Border Cave in South Africa, a fire preserved underground plant stems. The two sites are millions of years apart. A visitor could learn something from the contrast in preservation. How can you show three traces together without suggesting that they came from the same meal?',
    task: 'Choose a core, a flake and a charred stem for a trial arrangement. Place the two site names and dates where the visitor will see them first. Write one observation and one inference per label. Include a tool that might have disappeared.',
    draft:
      'Gona, Ethiopia, about 2.6 million years ago. A core bears scars where smaller pieces came away. Several fitted pieces support the idea of repeated blows. A flake has a sharp edge that could have cut food. Border Cave, South Africa, about 170,000 years ago. Charred stems survived in a cave. People probably brought them there to eat. A wooden digging stick could have helped gather the plants. My audio guide would ask visitors to imagine the work that left no stone behind.',
    objection:
      'A visitor points to the flake and asks which plant someone cut with it. A second visitor thinks the wooden stick was found beside the stems. Your display has given the most space to a tool whose use here is uncertain. What made both visitors so confident?',
    check:
      'Try covering the labels. Ask someone to describe what they think happened. Change the order or spacing of the objects to make the different places and dates clear. Rewrite the sentence that most encouraged a mistaken connection.',
    revision:
      'I would put the core and flake side by side under a map of Gona, then give Border Cave a separate panel. My new audio opening would be “A stone can keep the mark of a blow. A fire can leave the shape of a plant. These clues come from different communities, separated by more than two million years.” I would show the stick as a sketch labelled “one possible tool.” A cut mark on a bone or plant residue on an edge could help investigate use. The sharpness of the flake alone leaves the task open.',
  },
  cities: {
    title: 'A delivery in two units',
    sources: [
      ['clay-accounts', 1],
      ['uruk', 2],
    ],
    case: 'A clay account in the Met collection records quantities of grain. The absence of verbs leaves the direction of some transactions open. At Shakhi Kora, testing the contents of bowls revealed traces of animal fats. A familiar vessel shape can mislead a reader about what it held. Your fictional store needs a way to record both what moved and which way it went.',
    task: 'Begin with 20 measures. Record five changes of +4, −3, +2, −1 and +6 measures. Then use baskets of two measures each for −2, +3, −1, −4 and +2 baskets. Record who made the last delivery and who witnessed it. Compute the closing balance.',
    draft:
      'The opening stock is 20 measures. The first five changes leave 28. The next five change the balance by −4, +6, −2, −8 and +4 measures. I close the day with 24 measures. My tenth entry reads “Delivery from House B, two baskets, four measures credited, witnessed by the porter.” I would keep a mark for the grain type and the name of the person who agreed to the conversion beside the entry.',
    objection:
      'The porter remembers one basket and a half. The house argues that its containers were larger than those in the store. An audit that checks only the arithmetic would accept the original balance. What did the witness actually count?',
    check:
      'Compare a disputed quantity with a disputed unit. Make one correction without erasing the original entry. Explain how a store could record an unfair distribution exactly and how a household could challenge the decision.',
    revision:
      'I would keep entry ten and add a dated correction. Suppose the porter and House B agree that 1½ standard baskets arrived. That brings the credit down from four measures to three and the closing stock from 24 to 23. Both parties sign the correction. A separate note records the conversion they used. If they still disagree about the size of a basket, I would leave the balance provisional and measure the contents together. A perfectly balanced account could still show one household receiving twice another’s ration. I would ask who set the allocation rule.',
  },
  empires: {
    title: 'A hearing about a blocked channel',
    sources: [
      ['aqueduct', 1],
      ['aqueduct', 3],
    ],
    case: 'The Pont du Gard carried water towards Nîmes across the Gardon valley. The route fell by about 25 centimetres per kilometre on average. Imagine a hearing about a stretch of channel near a town. Residents report that a fountain dries up each afternoon. A surveyor finds a raised deposit in the channel. The council wants to know whether to clear it or divert the water.',
    task: 'Draw a 200-metre section with the average fall. In this fictional budget, clearing costs six days of labour and a bypass costs eighteen. Each later inspection takes one day on the original route and half a day on the bypass. Compare costs over four inspections.',
    draft:
      'I would mark a fall of five centimetres over the section and sketch the obstruction separately. Clearing and four inspections require ten days of labour. Building a bypass and inspecting it four times requires twenty days. I would recommend clearing first. If the fountain still ran dry, I would check for another obstruction and ask residents when they saw the change. These figures are a proposal for a hearing, with a model gradient drawn from the site guide.',
    objection:
      'A resident asks why a channel blocked all day would cause trouble only in the afternoon. A worker says the deposit could return in weeks. The drawing shows a slope but leaves out water depth, changing demand and the labour of clearing the same place again.',
    check:
      'Give each speaker a sentence of evidence. Find the number of inspections at which the costs would match if no new clearing was needed. Add one observation that would change each speaker’s mind.',
    revision:
      'The site guide gives a route average. I would ask the surveyor for the actual elevations on both sides of the deposit. At 24 inspections the costs are equal at 30 days. A second clearing could bring the bypass into consideration earlier. The resident wants morning and afternoon flow measurements before construction. The worker points to the channel study and asks for depths along the route, since water can flow across a level stretch. I would authorise a short survey first and give the hearing a date to examine the results.',
  },
  networks: {
    title: 'A lamp ordered from across the sea',
    sources: [
      ['monsoon', 2],
      ['monsoon', 1],
    ],
    case: 'Around 1137–1140 Yosef ben Avraham wrote from Aden to Avraham Ibn Yiju on the Malabar coast. In the margin he specified a lamp with an eight-sided column, a strong base and a head for two wicks. He asked for the parts to be separate. The letter lets us trace a design in words. What other evidence could show that the design travelled back as a finished object?',
    task: 'Draw five points for the sender, recipient, workshop, carrier and intended destination. Use one line for messages and another for goods. Label each uncertain step. Remove the carrier and test what remains of your account.',
    draft:
      'I would draw a solid arrow from Yosef to Ibn Yiju for the request. A dashed arrow leads to a workshop, then to a carrier and back to Aden. The possible return journey has a different label from the outward message. The merchant describes a lamp that could move up and down the column. A maker would need to decide how to achieve that movement. If no ship were available, the instructions could still be in the hands of a craftsperson.',
    objection:
      'Your diagram puts Aden first and last. A reader might think the workshop simply followed orders and that the lamp arrived. Look at the request for a movable head. Who would have to resolve the design problem? Which link in your drawing has the least evidence?',
    check:
      'Tell the story once from the customer’s position and again from the workshop. Preserve the distinction between a specification and a finished object. Ask what seasonal travel might change about the chance to seek clarification.',
    revision:
      'From Aden, this is a request for a lamp made to particular requirements. From the workshop, it is a problem of fitting separate parts that can move. I would mark the workshop design as a proposed step and leave the return journey dashed. The account of seasonal winds helps explain why asking a question and receiving a reply might take months. It cannot date a voyage for this lamp. A reply describing a trial fitting or an acknowledgement of receipt would change my account more than a line on a modern shipping map.',
  },
  oceans: {
    title: 'A silver route with a missing link',
    sources: [
      ['silver', 1],
      ['silver', 2],
    ],
    case: 'The first map shows an Andean mining city and a Pacific trade route. At Potosí, colonial authorities compelled communities to supply workers. Across the Pacific, merchants exchanged American silver for goods including silk. A curator wants to draw one continuous arrow between the mine and Manila. The sources describe two parts of a system. Which steps belong on a map of a particular shipment?',
    task: 'Put Potosí, Acapulco, Manila and a Chinese market on a sketch. Use solid lines for documented trade and a different mark for a possible connection. On the second map show one labour obligation and a place where people could respond to it.',
    draft:
      'I would draw the galleon route from Acapulco to Manila and show an onward connection to China. A dotted line joins Potosí to the Pacific trade. At the mining city my second map would mark a compulsory turn and a paid working day. A family could move to another province to escape the draft. I would place that action beside the labour obligation. It gives the map a route that a history of the silver alone would miss.',
    objection:
      'The first map gives the ship a long journey. The second compresses seventeen provinces into one mark. A reader could easily conclude that all workers stayed put and that all the silver came from the same mountain. What could a change of scale reveal?',
    check:
      'Give each map a title that says whose movements it shows. Add a date and a source to every connection. Write one sentence that a merchant might dispute and another that a mining household might dispute.',
    revision:
      'I would call the first map “Pacific commerce after 1571” and mark the mine as one possible origin. A separate inset would show Potosí and the provinces supplying workers under the system reorganised in the 1570s. I would label migration as a response documented in the seventeenth century. Some workers also took paid jobs between compulsory turns. The merchant’s profit cannot establish a household’s gain. To connect this map to one shipment I would seek matching receipts for metal leaving a mill, changing hands and entering a named ship.',
  },
  industry: {
    title: 'One engine and forty-three machines',
    sources: [
      ['steam', 4],
      ['cotton', 2],
    ],
    case: 'At Matthew Boulton’s Soho works in Birmingham an engine built in 1788 drove forty-three metal polishing machines. Imagine a manager proposing longer runs to spread the cost of starting the engine. A later inspector’s account from a textile mill gives a reason to ask what long runs could mean for workers. These belong to different workplaces. Use the second source to frame a question for the first.',
    task: 'Model ten polishing stations. Each finishes two pieces per hour when running. In an eight-hour shift, stopping the engine for two hours leaves six productive hours. A proposed repair would reduce the stoppage to one hour. Compare the two shifts and vary the new delay by a quarter.',
    draft:
      'The old shift produces 120 pieces, or 15 per scheduled hour. The repaired engine would support 140 pieces, or 17.5 per scheduled hour. With a delay of 45 minutes the total would be 145. At 75 minutes it would be 135. I would recommend a trial repair. A common power source means that one hour saved at the engine can give each station another hour of work.',
    objection:
      'A worker asks who will make the repair and when. If the extra running time replaces a meal break, the calculation could look exactly the same. A nearby resident asks whether a longer run will increase smoke. Your report gives no measure for either concern.',
    check:
      'Give the manager and a worker different recommendations. Choose one cost to measure in the trial. Use the inspector’s report to identify a question you would ask workers directly. Keep the dates and workplaces clear.',
    revision:
      'The manager could fund a trial because the output gain persists across the range of delays. A worker could request a separate maintenance shift and a guarantee that the break remains. I would record repair time, meal breaks and the number of pieces rejected. The 1836 inspector asked boys about their actual working hours before checking a time book. I would follow that example with accounts from the polishing stations. I would also ask residents when they noticed smoke and compare those times with fuel use before recommending longer runs.',
  },
  signals: {
    title: 'Which day did the camera record?',
    sources: [
      ['salt-march', 1],
      ['salt-march', 2],
    ],
    case: 'A radio producer wants a short report on the Salt March in India. The chronology places Gandhi’s breach of the salt law at Dandi on 6 April 1930. Malavika Karlekar discusses a photograph of Gandhi collecting salt at Bhimrad three days later. The archive also contains a view of Sarojini Naidu greeting Gandhi at Dandi. How can a listener distinguish these events in a report that lasts twenty seconds?',
    task: 'Choose a dated entry and one photograph. Record their creator or custodian, date, intended audience and what each can establish. Write a short script in your own words. Keep the links with the script.',
    draft:
      'My script reads “On 6 April 1930, Gandhi broke the British salt law at Dandi. A photograph shows Sarojini Naidu greeting him there. The familiar picture of Gandhi picking up salt comes from a later action at Bhimrad.” I would attach the chronology to the date and the historian’s essay to the two captions. I would mark the script as a modern account and keep a note of the time allowed for it.',
    objection:
      'An editor searches for “women making salt in Bombay” and finds nothing. The script names one woman but gives the listener no way to discover the organising work that took place away from Gandhi’s route. How would you make that work findable without changing the date of the Dandi event?',
    check:
      'Write two catalogue entries with distinct places and dates. Test a search by a participant’s name and one by an action. Rewrite the report for a listener who has never seen either picture.',
    revision:
      'My Dandi record includes 6 April, Gandhi, Naidu and the breach of the salt law. A separate Bombay record names Kamaladevi Chattopadhyay and the collection of seawater at Chowpatty. I would use “salt making” for both and keep the exact day in Bombay open until I could verify it. My new script reads “Gandhi broke the salt law at Dandi on 6 April 1930. In Bombay, Kamaladevi Chattopadhyay and other women organised volunteers to gather seawater and make salt.” The link to Karlekar gives listeners a route to the wider story.',
  },
  digital: {
    title: 'Open a page that moved',
    sources: [
      ['web', 1],
      ['web', 3],
      ['internet', 1],
    ],
    case: 'A student opens a course page from an old bookmark. The text loads. A diagram has disappeared and a reference now leads elsewhere. Trace the request back to three decisions. Researchers connected independent networks, Berners-Lee proposed links among documents, and CERN released the Web software for public use. A history of the page also needs the person who maintained the diagram.',
    task: 'Draw the browser, the network and the server. Give the page and diagram separate addresses. Write down three outcomes for a test in which the page is present, the image has moved and a saved copy contains both. Identify which observations need a real browser.',
    draft:
      'My diagram sends a request to the server and brings the page back to the browser. The browser then asks for the image. With both files present the reader sees both. If only the image moves, the page can still load. A saved copy containing the files and working local links could show the old version. I would record which test used the network and ask the maintainer for a dated record of the move.',
    objection:
      'A second student opens the bookmark and still sees the diagram. Your account assumes that every reader makes the same requests. The image may be saved locally, or the students may have reached different copies of the page. Which claim can you still defend?',
    check:
      'Repeat your test with a previously visited copy and a fresh visit. Record the date, addresses and visible result. For your final essay, return to your first museum case. What might a future historian infer from one copy of a page?',
    revision:
      'I would preserve the old page, the new page and a record of the addresses each one uses. My test would compare a fresh visit with a saved copy. A working image in the saved copy would establish that the student had access to it there. A server record could help date a request to the original address. As with a stone and a matching flake, the relationship between traces carries evidence. A future historian would still need a way to date each trace before claiming that everyone saw the same page.',
  },
}

export function projectGuide(era: number) {
  const guide = guides[eras[era].id]
  const readings = guide.sources.map(([id, n]) => getLesson(id)!.sources[n - 1])
  return { ...guide, readings }
}
