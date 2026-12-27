import type { Seminar } from './types.ts'

export const signals: Record<string, Seminar> = {
  'field-telegraph': {
    title: 'A message with a paper trail',
    sections: [
      {
        title: 'The work before the demonstration',
        paragraphs: [
          'A room in the United States Capitol filled with people waiting to see whether a message could travel by wire. The demonstration on 24 May 1844 gave them a reason to remember the names of Samuel Morse and Alfred Vail. It also depended on work that had begun long before the visitors assembled.',
          'The Library of Congress describes nearly a year of work by people including wire manufacturers, ditch diggers and pipe layers. A line connecting Washington and Baltimore required access to land, a supply of material and a way to protect the connection across the route. A broken section could make the most carefully prepared message impossible to send.',
          'At the other end, Vail worked at the Mount Clare railway depot. A station was a useful place for a message to arrive. It brought together people who could carry news further. The wire could move a signal rapidly between two points. The last part of the journey might still depend on someone walking across town.',
          'A reader might compare the cost of laying a line with the cost of sending a letter. The first cost has to be paid before a single message can travel. Once a line is working, many senders can use it in succession. A commercial history would need to know how many people paid for that service and what kinds of news justified the expense.',
        ],
        sources: [
          ['telegraph', 3],
          ['telegraph', 1],
        ],
      },
      {
        title: 'Four tapes and two journeys',
        paragraphs: [
          'The Washington strip in the Library of Congress belongs to a set of four recordings made on the day. The sender made an outgoing record. The receiver recorded the incoming message in Baltimore. Vail returned the message and both ends recorded that journey too.',
          'Imagine reading only the Washington strip. A person could see a series of marks and the letters added to explain them. To establish what reached Baltimore, a historian would want to compare the other end of the connection. A record of the reply adds evidence of how the receiver understood the words.',
          'The later international Morse recommendation gives a different kind of record. It describes a convention for sending and reading signals. The strip preserves an example from a particular demonstration. Reading the two together invites a question about the history of the code. Which features of the older system would a later operator recognise, and which would require a contemporary guide?',
        ],
        sources: [
          ['telegraph', 1],
          ['telegraph', 2],
        ],
      },
    ],
    exercise: {
      title: 'A discrepancy on the return path',
      rows: [
        ['Outgoing', 'In a practice record, Washington sends a message containing the word EAST.'],
        ['Incoming', 'Baltimore records EAST.'],
        ['Return', 'The outgoing tape in Baltimore and the incoming tape in Washington both read WEST.'],
      ],
      choices: [
        ['On the line from Washington to Baltimore.', 'Both ends of the first journey agree on EAST.'],
        [
          'Between the incoming and outgoing records in Baltimore.',
          'The first appearance of WEST is in the message sent back.',
        ],
        ['On the return line to Washington.', 'Both ends of the return journey agree on WEST.'],
      ],
      question: 'Where should an investigator start looking for the change?',
      answer: 1,
      task: 'Lay out the four tapes and mark the first disagreement. Write a request for the evidence that would help distinguish a copying error from a deliberate correction. Give one reason to preserve the marks on the tape as well as the written words.',
      example:
        'The first two records agree on EAST. The change appears before Baltimore sends the reply, which both return records give as WEST. I would ask the operator whether a correction arrived separately and whether anyone made a draft of the reply. I would compare the physical marks with the letters written beneath them. An annotation could introduce a difference even when the machine recorded the intended signals. The original marks let another reader test that possibility using the code in use on the line.',
    },
  },
  'connect-telegraph': {
    title: 'How a receiver knows what arrived',
    sections: [
      {
        title: 'A reply to a human sender',
        paragraphs: [
          'A telegraph operator can read a message back to the sender. That takes time, especially if the message is long. The reply gives the original sender a chance to notice a missing word or a change of meaning. The four strips associated with the 1844 demonstration show how the two journeys could leave separate records.',
          'A later operating convention can offer a quicker way to deal with a mistake. The international Morse recommendation includes signals for managing communication as well as letters and numbers. A person receiving such a signal needs to recognise when it belongs to the procedure of sending and when the marks represent part of the message.',
          'Imagine an operator asking for one word again. The sender must know which word the receiver wants. A time, position or nearby word could help identify it. Without a shared reference the two operators could spend longer discussing the missing word than sending the whole text again.',
        ],
        sources: [
          ['telegraph', 1],
          ['telegraph', 2],
        ],
      },
      {
        title: 'A reply about a position',
        paragraphs: [
          'On a TCP connection the sender and receiver use positions in a stream of bytes. A receiver can acknowledge the next position it expects. If the first hundred bytes have arrived in order, the acknowledgement can say where the next byte belongs without copying the contents back to the sender.',
          'A later segment might arrive while a gap remains. The receiver can hold the later bytes until the missing ones arrive. Repeated acknowledgements of the same position can give the sender information about the gap. A delayed acknowledgement can also leave the sender uncertain about the state of the connection.',
          'Consider a message that asks for a new order. A sender might repeat the request after waiting too long for a reply. If the receiving application has already placed the order, a second request could cause a second purchase. Checking the sequence of bytes solves one problem. Recognising a repeated business request requires information about the order itself.',
          'The system deals with delivery of data. A reply from the person or application at the other end is a separate matter. A message can arrive intact and still leave its recipient uncertain about the intended action. An operator reading a telegram and a machine receiving bytes face related questions about what counts as a successful delivery.',
        ],
        sources: [
          ['internet', 3],
          ['internet', 1],
        ],
      },
    ],
    exercise: {
      title: 'A gap in the stream',
      rows: [
        ['First arrival', 'A model receiver expects byte 1. It receives bytes 1 through 4.'],
        ['Second arrival', 'It receives bytes 8 through 10 and holds them.'],
        ['Third arrival', 'It receives bytes 5 through 7.'],
      ],
      choices: [
        ['Position 5, because the original gap began there.', 'The third arrival fills that gap.'],
        [
          'Position 8, because the third arrival ended at 7.',
          'The receiver already holds bytes 8 through 10.',
        ],
        ['Position 11.', 'The receiver now has the entire sequence from 1 through 10.'],
      ],
      question: 'What is the next expected position after the third arrival?',
      answer: 2,
      task: 'Write the next expected position after each arrival. Now suppose the last acknowledgement goes missing and the sender repeats bytes 5 through 7. Explain what the receiver should do. Compare the acknowledgement with a telegraph operator repeating a word.',
      example:
        'The next expected positions are 5, 5 and 11. The second arrival leaves a gap, and the third fills it. If bytes 5 through 7 arrive again, their positions show that the receiver already has them. It can acknowledge position 11 again without adding a second copy to the stream. An operator repeating a word gives the sender a chance to check what the receiver read. An acknowledgement of a byte position describes progress through a stream and leaves the meaning of the message to another layer.',
    },
  },
  'field-total-war': {
    title: 'Who could speak for the home front?',
    sections: [
      {
        title: 'A movement divides over war',
        paragraphs: [
          'At the outbreak of war in August 1914, British suffrage campaigners faced a decision. Some suspended their public demonstrations to support the war effort. Others opposed the war. The Imperial War Museums timeline identifies both responses. A reader looking for a single position held by all women would miss a political disagreement inside the movement.',
          'In July 1915 the Women’s Great Procession went through London. Its demand for access to munitions work gives us evidence of a barrier. People wanted the opportunity to contribute and had to make a public case for it. A record of the procession gives a historian a place to look for the arguments used to persuade employers and officials.',
          'Now imagine a woman who already worked for wages. Moving into a new industry might bring a different income and a different risk. A colleague who continued the same work as before could face changes in prices or in the demands of a household. A history of mobilisation needs both women.',
        ],
        sources: [
          ['total-war', 2],
          ['total-war', 1],
        ],
      },
      {
        title: 'The register of people who could vote',
        paragraphs: [
          'The House of Commons Library estimates that two in five men could not vote before 1918. Property and residence qualifications mattered. Men serving abroad also presented a problem for officials using an old electoral register. A government contemplating an election needed a way to identify eligible voters who were away from home.',
          'The Representation of the People Act of 1918 changed the rules. For men, a residence qualification replaced the property requirement. Service voters could qualify at nineteen. Women had to be at least thirty and meet a further qualification. The same statute could extend the vote to one young person serving abroad and leave a woman working in a British factory outside the electorate.',
          'The difference gives us a way to test a popular story about the vote as a reward for war service. Compare the work people did with the conditions that the law specified. Service was part of the political argument. The rule for identifying a voter could turn on age, residence or property instead.',
        ],
        sources: [['total-war', 3]],
      },
    ],
    exercise: {
      title: 'Work and the parliamentary register',
      rows: [
        ['Procession', 'A public campaign demands access to munitions work in July 1915.'],
        [
          'Register',
          'A practice record lists a woman aged 26 who has spent three years in a wartime factory.',
        ],
        [
          'Service',
          'Another entry lists a man aged 19 serving overseas. Assume he meets the registration rules for service voters.',
        ],
      ],
      choices: [
        [
          'The man could qualify while the woman fell below the age requirement.',
          'The service provision and the age limit for women gave different results.',
        ],
        [
          'Both qualified because they contributed to the war.',
          'The law specified conditions beyond service in a wartime occupation.',
        ],
        [
          'Neither qualified because both were younger than thirty.',
          'The age limit of thirty concerned women’s eligibility in this statute.',
        ],
      ],
      question: 'Which reading of the 1918 rules fits the two entries?',
      answer: 0,
      task: 'Write a caption that explains what the procession demonstrates and what the register can establish. Calculate the share of men the Commons Library says lacked the vote before 1918. Name a further source that could reveal whether a particular eligible person voted.',
      example:
        'The procession shows a demand for access to war work. The register illustrates how different rules could apply to people doing that work. Two in five men amounts to forty percent. The age restriction left the younger woman without a parliamentary vote despite her work. The service voter could qualify. I would look for a marked electoral register or another record of participation before claiming that he cast a ballot. An entry recording eligibility alone tells us what he could do.',
    },
  },
  'connect-total-war': {
    title: 'Work at the bottleneck',
    sections: [
      {
        title: 'A factory receives an urgent order',
        paragraphs: [
          'During the First World War, the demand for shells could reach a factory much sooner than the materials needed to produce them. A manager had to arrange labour, machinery and supplies. A new worker might be ready to start while a skilled worker was still needed to teach the operation.',
          'A shortage at the front gave army commanders a reason to blame production.',
          'To reconstruct the delay, start with a dated request. Give it a place on a timeline beside the arrival of materials and the first day of work. Both records could show an interruption before anyone measured output at the factory. This is why two accounts that disagree about a shortage can each contain accurate information. A government could ask how many orders had reached manufacturers and when. A factory manager could point to a delay in securing supplies. Each person might describe a different part of the same interruption.',
          'Consider the difference between a record of orders and a record of deliveries. If a factory receives a second order before it fills the first, the total amount requested rises. That change can look like a fall in performance even when the workshop produces the same number of items each day.',
        ],
        sources: [
          ['total-war', 1],
          ['total-war', 2],
        ],
      },
      {
        title: 'A clock can hide a delay',
        paragraphs: [
          'In a nineteenth-century textile mill the time book offered an inspector a way to study work. The inspector also asked children what happened during the hours entered in the book. The same hour could include work at a machine, a meal or a delay while a worker waited for material.',
          'The comparison with wartime production gives us another question. Where did the work stop? A spinning mill could receive fibre late. A munitions plant could have an order it could fill only after another workshop supplied a part. Keeping the workers at their stations for a longer day might have little effect on output.',
          'A useful account of the factory would show the quantity entering each operation, the number of people who performed it and the time spent waiting. An inspection would add information about the conditions under which those people worked. The cost of a delay could fall on a worker long before it appeared in the accounts of a customer.',
        ],
        sources: [
          ['cotton', 2],
          ['cotton', 1],
        ],
      },
    ],
    exercise: {
      title: 'A factory with three stages',
      rows: [
        ['Materials', 'In a teaching example the store can supply 120 sets of parts each day.'],
        ['Assembly', 'The workshop can put together 90 finished items in a day.'],
        ['Dispatch', 'The transport service can carry 70 items a day. There is no opening stock.'],
      ],
      choices: [
        [
          '120, because the parts are available.',
          'The materials must pass through assembly and dispatch.',
        ],
        [
          '90, because the workshop can finish that many.',
          'Twenty finished items still need transport.',
        ],
        [
          '70, because dispatch is the limiting stage.',
          'The smallest daily capacity determines delivery in this model.',
        ],
      ],
      question: 'How many items can reach the customer on the first day?',
      answer: 2,
      task: 'Draw the three stages and mark the number waiting at each boundary after one day of full production. Double the assembly capacity and recalculate deliveries. Give the manager a reason to investigate a different stage before asking workers for a longer shift.',
      example:
        'The store can supply thirty more sets than assembly uses. Ninety items are finished and twenty remain after seventy leave. With assembly capacity of 180, the available parts still limit output to 120. Dispatch still carries only seventy, leaving fifty finished items waiting. A longer assembly shift would add to that queue. I would ask the transport service about missed collections and available vehicles. I would also ask workers whether moving or storing the extra items added time to their day.',
    },
  },
  'field-broadcast': {
    title: 'A microphone in a room',
    sections: [
      {
        title: 'What the studio photograph shows',
        paragraphs: [
          'In a photograph taken around 1932, a microphone stands on a desk in Studio 7A at Broadcasting House. The museum identifies the room as the Empire Studio and the microphone as a condenser type known by the nickname “Bomb”. A viewer can study the placement of the instrument and ask where the speaker would have sat.',
          'A microphone turns changes in air pressure into an electrical signal. In a condenser microphone, a thin surface moves with the sound. Its movement changes an electrical property that can be measured. The signal can then be amplified and carried to another part of the building.',
          'Think about the work of speaking into that instrument. A reader who turned away to address a visitor might become difficult to hear at home. Someone in the studio could see the change immediately. A listener with a receiver might blame the set or the signal. The photograph gives a historian a reason to look for instructions about the use of the room.',
          'A photograph of a studio can also show the work of staging a broadcast for an unseen audience. The person who places the microphone chooses how much space the speaker has for a script. Pages that rustle near the instrument could become part of the signal. A surviving instruction to a speaker would help us distinguish a carefully arranged desk from a studio prepared for the photograph.',
        ],
        sources: [['broadcast', 1]],
      },
      {
        title: 'Two kinds of audience in one building',
        paragraphs: [
          'In 1932 the BBC also experimented with a low-definition television service from Studio BB in the same building. The museum reports a peak audience of around five thousand viewers. That figure belongs to a particular service. The millions of radio licences issued in Britain by that time tell us about a different part of broadcasting.',
          'A historian who starts with the equipment can follow a signal through microphones, amplifiers and recording devices. A historian who starts with the household can ask how people arranged a room around a receiver. The first approach helps explain what a studio could produce. The second asks who had an opportunity to hear or see it.',
          'In the United States, advertising helped pay for programmes. A sponsor might care about the number of people listening at a certain hour and whether they bought a product afterwards. A licence total would give the sponsor a poor answer to either question.',
        ],
        sources: [
          ['broadcast', 1],
          ['broadcast', 2],
        ],
      },
    ],
    exercise: {
      title: 'An equipment label and an audience estimate',
      rows: [
        ['Studio 7A', 'A photograph shows a microphone on a desk around 1932.'],
        [
          'Studio BB',
          'A separate account describes an experimental television service with about 5,000 viewers at its peak.',
        ],
        ['Radio', 'Britain had issued more than five million radio licences by the end of 1932.'],
      ],
      choices: [
        [
          'The two audience figures refer to different services and different units.',
          'A peak estimate of viewers and a total of licences cannot be treated as two counts of the same audience.',
        ],
        [
          'Every radio licence holder watched the television service.',
          'The record distinguishes radio reception from the smaller experimental television audience.',
        ],
        [
          'The microphone identifies the size of the radio audience.',
          'The photograph shows equipment. A count of listeners needs another source.',
        ],
      ],
      question: 'Which conclusion can you draw?',
      answer: 0,
      task: 'Write a caption for the studio photograph and a second for the television service. Add one question about a listener that each source leaves open. Propose an observation that could help a historian estimate how many people shared one receiver.',
      example:
        'The microphone on the desk in Studio 7A shows part of the work of producing sound. I would ask whether a speaker could hear the signal that reached listeners. The experimental service from Studio BB reportedly reached about five thousand viewers at its peak. I would ask where those viewers gathered. A household diary naming the people who listened together, compared with diaries from other households, could help estimate how often several people shared a set. The licence figure gives no such count for a specific programme.',
    },
  },
  'connect-broadcast': {
    title: 'One set, several readers',
    sections: [
      {
        title: 'Who was listening at eight?',
        paragraphs: [
          'For the first generation of broadcasters, a receiver offered a connection to a household. A programme at eight could reach everyone in the room. A neighbour who came in to hear the news could increase the audience without adding a single receiver to the total.',
          'Now move the programme to a different hour. A person who worked late might miss it. Another might listen only while preparing a meal. A broadcaster could know the schedule in great detail and still have little information about who stayed for the whole programme.',
          'A letter to the station might identify one listener and mention several relatives. If the letter concerned a complaint, the other people in the room might have disagreed. Even a direct response from a listener has to be interpreted in the context of the household.',
          'A letter can also have a history of its own. A station might keep unusually detailed complaints and discard routine requests after answering them. A historian who counted letters in that collection could mistake a policy about what to preserve for a change in public opinion. A comparison with the station’s register of incoming mail would help test that reading.',
        ],
        sources: [
          ['broadcast', 1],
          ['broadcast', 2],
        ],
      },
      {
        title: 'A page that can be shared',
        paragraphs: [
          'An early Web page at CERN could point to a directory or a guide for using a computer. A reader could bring it up on a screen, show it to a colleague and print a copy for another person. A server log could record only the original request.',
          'A different visitor might reload the same page several times. A count of requests would rise even if no additional people read it. A browser could also keep a copy locally and display it again without contacting the server. One request can support several readings, and several requests can serve one person.',
          'The two technologies invite a comparison of evidence. A radio licence helps estimate the number of places where listening was possible. A Web request can identify a moment when a computer asked for information. A study of people requires another way of learning who was present and what they did.',
        ],
        sources: [
          ['web', 1],
          ['web', 2],
        ],
      },
    ],
    exercise: {
      title: 'A programme and a page',
      rows: [
        [
          'Radio',
          'In a teaching survey three households each have one receiver. Two, four and one people listen.',
        ],
        ['Web', 'Two readers share one screen. One opens the page and refreshes it twice.'],
        [
          'Print',
          'A third reader later receives a printed copy. No additional request reaches the server.',
        ],
      ],
      choices: [
        [
          'Three listeners and three readers.',
          'The first number counts receivers. Seven people listened.',
        ],
        [
          'Seven listeners and three readers.',
          'The households report seven listeners. Two people saw the page on screen and one read it on paper.',
        ],
        [
          'Seven listeners and four readers.',
          'Three requests and a printed copy are four events. They involve three people.',
        ],
      ],
      question: 'How many listeners and readers does the survey identify?',
      answer: 1,
      task: 'Make a table for receivers, requests, copies and people. Explain how a change in one column could leave the others unchanged. Propose a question that could help a broadcaster and a Web publisher learn whether people understood the information.',
      example:
        'I record three receivers and seven listeners. The server receives three requests. One printed copy takes the page to a third reader. Another refresh would add a request without adding a person. Another guest at the radio could add a listener without changing the number of sets. I would ask a small group to describe a practical instruction in their own words and say what they would do next. A person who heard or opened the message might still need help interpreting it.',
    },
  },
  'field-salt-march': {
    title: 'Who continued after the march?',
    sections: [
      {
        title: 'A movement with more than one timetable',
        paragraphs: [
          'The march to Dandi gave the campaign against the colonial salt laws a visible beginning. To study what happened next, put the dates of other gatherings beside the date on which Gandhi broke the law. A second sequence becomes visible.',
          'On 10 April 1930 Gandhi published an appeal asking women to concentrate on spinning cloth and picketing liquor shops. A women’s conference at Dandi on 13 April adopted a resolution on prohibition. Those records give a historian evidence of a debate about what kinds of political work women should undertake.',
          'The story looks different from Bombay. Kamaladevi Chattopadhyay helped organise early morning processions and the collection of seawater. On 16 April she led more than five hundred people towards a salt depot at Wadala. The people involved in this campaign could respond to the national appeal and still make their own choices about where and how to act.',
        ],
        sources: [
          ['salt-march', 2],
          ['salt-march', 3],
        ],
      },
      {
        title: 'A photograph of an organiser',
        paragraphs: [
          'Look at the photograph of Avantikabai Gokhale leading women who carried seawater in Dadar. Each vessel gives a clue to the practical work of the campaign. Someone had to bring a container, travel to the shore, carry water back and find a place to evaporate it.',
          'The same organiser later helped arrange the raising of a Congress flag in Bombay on 26 October. The police commissioner had banned such activity. Gokhale was arrested and imprisoned for six months. A timeline that ended with the collection of salt in April would miss a later use of the relationships and experience gained in the movement.',
          'Malavika Karlekar also draws attention to the newspapers that showed prominent participants and actions at the shore. A reader seeing a photograph might learn about an event far from home. A person who organised a meeting might have learned about it through friends. The route by which an action became known deserves a place on the map alongside the people who took part.',
          'Consider the word “leader” in a newspaper caption. It might identify the person at the front of a procession. A list of people who arranged transport, supplied fuel or invited neighbours could describe another kind of leadership. A reader who compares the two records has a way to see how an event came together before anyone appeared in the photograph.',
        ],
        sources: [['salt-march', 2]],
      },
    ],
    exercise: {
      title: 'A calendar of participation',
      rows: [
        ['10 April', 'Gandhi publishes an appeal about spinning and picketing.'],
        ['16 April', 'Chattopadhyay leads a group towards the salt depot at Wadala.'],
        ['26 October', 'Gokhale organises the raising of a Congress flag in Bombay and is arrested.'],
      ],
      choices: [
        [
          'Women followed a single programme fixed on 10 April.',
          'The other records show different kinds of action organised by women.',
        ],
        [
          'The movement included different activities and continued beyond the initial march.',
          'The April and October events show several kinds of participation over time.',
        ],
        [
          'The flag raising occurred on the day the march reached Dandi.',
          'The October date belongs to a later phase of the campaign.',
        ],
      ],
      question: 'Which interpretation uses all three dates?',
      answer: 1,
      task: 'Write a three-entry timeline from the standpoint of an organiser in Bombay. Mark the difference between an appeal and an action. Add one question about how volunteers learned where to meet and identify a record that could answer it.',
      example:
        'I would mark the appeal on 10 April as a proposal for the work women might do. The gathering at Wadala on 16 April records a different action. The flag raising on 26 October shows an organiser continuing to challenge colonial authority later in the year. I would ask whether volunteers learned the location of the gathering from a notice, a newspaper or a neighbour. A dated handbill or an account by someone who organised the meeting could help establish how the invitation reached them.',
    },
  },
  'connect-salt-march': {
    title: 'A public message and a public act',
    sections: [
      {
        title: 'A ruler describes his own conduct',
        paragraphs: [
          'One of Ashoka’s rock edicts begins with an account of animals killed in the royal kitchen. The ruler describes a sharp reduction and expresses an intention to end the practice. A reader can ask why a king would put a detail about food preparation on a public monument.',
          'The example gives the audience a way to imagine what a general principle means in daily life. A court kitchen has staff, suppliers and a routine. A change in what people prepare there would affect what other people have to provide. The inscription invites the reader to treat that change as an example of the ruler’s conduct.',
          'A report of supplies purchased for the court could help test the claim. Such a record would have to cover a comparable period and distinguish purchases for the kitchen from those for other purposes. The example in the edict remains evidence of the conduct the ruler wanted to present.',
          'The timing of the message matters too. The edict sets past conduct beside a present change and a future intention. A reader can distinguish the three by looking at the verbs. A future promise requires later evidence before it can enter a history of what the court actually did.',
        ],
        sources: [
          ['ashoka', 1],
          ['ashoka', 2],
        ],
      },
      {
        title: 'A household challenges a law',
        paragraphs: [
          'In India in 1930, making salt took an everyday household activity into public view. A person who gathered salt on the shore challenged a rule maintained by a colonial government. A person who helped make it in a neighbourhood could repeat the action far from the place of the first demonstration.',
          'Kamaladevi Chattopadhyay later described why salt had particular significance for women who prepared meals. Her explanation gives us the viewpoint of an organiser. It helps us ask why a familiar ingredient could make a political issue visible in many households.',
          'The comparison reaches across very different periods and political circumstances. A Mauryan ruler presents his household as an example for others. People in a movement against colonial rule use household work to challenge the authority to make a law. In each case, the daily activity gives a reader a concrete way to understand a claim about power.',
        ],
        sources: [
          ['salt-march', 2],
          ['salt-march', 3],
        ],
      },
    ],
    exercise: {
      title: 'Who is making the claim?',
      rows: [
        ['Edict', 'A ruler reports a change in the practice of his kitchen.'],
        [
          'Memoir',
          'An organiser explains why a protest involving salt appealed to women who prepared meals.',
        ],
        ['Photograph', 'A group in Bombay carries pots of seawater.'],
      ],
      choices: [
        [
          'The edict presents a royal example. The memoir and photograph give evidence of participation in a challenge to authority.',
          'Their purposes differ, as do the people who made the claims.',
        ],
        [
          'Both accounts prove that every household changed its practices.',
          'A royal assertion and a particular group’s actions cannot establish a universal response.',
        ],
        [
          'The photograph reveals the number of animals used at the royal court.',
          'It records an entirely different event and period.',
        ],
      ],
      question: 'Which statement best distinguishes the records?',
      answer: 0,
      task: 'Write a note for each source about its maker, its intended audience and the action it describes. Identify one record that could check the king’s claim and another that could show how an individual participant interpreted the salt law.',
      example:
        'The edict presents a ruler’s account of change to a public audience. A record of provisions entering the kitchen could help test the claim. The memoir offers an organiser’s explanation of the appeal of a protest. The photograph gives evidence of people carrying water in Bombay. I would seek an account by one of the people in the group about why she joined. A request to change a law, a decision to disobey it and a report of that decision would each tell us something different about the movement.',
    },
  },
  'field-deportations': {
    title: 'A note from the assembly point',
    sections: [
      {
        title: 'What Vladka Meed remembered',
        paragraphs: [
          'In a recorded interview, Vladka Meed describes the deportation of her mother and younger brother from the Warsaw ghetto. The United States Holocaust Memorial Museum presents her testimony with a transcript and a short account of her work in the Jewish underground. The transcript makes it possible to follow her words in writing.',
          'Meed describes trying to get her family out of the Umschlagplatz, the assembly point from which German authorities deported Jewish people. She remembers a watch and the possibility of offering it to a policeman. The attempt failed. She also describes the difficulty of deciding whether to go with her family. Information she had received through the underground shaped her understanding of the danger.',
          'A historian reading this passage needs to preserve the difference between what Meed did, what she hoped to do and what she learned from others. The watch gives a concrete detail about an effort to save her family. The memory of a decision gives us evidence about a person facing choices imposed on her by the perpetrators.',
          'The museum also gives us a way to study Meed’s work beyond the interview. It identifies her connection to a Jewish youth movement and to the Jewish Fighting Organization. Those details help a reader understand how news could reach her. They also give a reason to look for records made by other people who supported resistance in the ghetto.',
        ],
        sources: [
          ['deportations', 2],
          ['deportations', 4],
        ],
      },
      {
        title: 'What a message could convey',
        paragraphs: [
          'Meed recalls a note sent out by her brother. It conveyed hunger and the fact that they were leaving. In the same account she describes bread and marmalade distributed before people boarded the trains. She understood this as part of the deception about where the deportees were going.',
          'The museum’s history explains that German authorities disguised deportations to killing centres as a move to work elsewhere. The SS and police, assisted by auxiliaries, deported Jews from the Warsaw ghetto to Treblinka in the summer of 1942. German personnel murdered them there.',
          'The testimony and the museum history give us different ways to understand the event. One preserves a family’s experience of separation and the memory of a message. The other identifies the policy and the people who carried it out. A description of the note should make clear that we know about it through Meed’s recollection.',
        ],
        sources: [
          ['deportations', 2],
          ['deportations', 1],
        ],
      },
    ],
    exercise: {
      title: 'Prepare a catalogue description',
      rows: [
        ['Testimony', 'Meed remembers an attempt to help her family and a note from her brother.'],
        [
          'Museum context',
          'The museum identifies the deportation from Warsaw to the Treblinka killing centre.',
        ],
        ['Record type', 'The collection presents a recorded interview and a transcript of it.'],
      ],
      choices: [
        [
          'The collection item is the original note written by Meed’s brother.',
          'The item is an interview in which Meed recalls the note.',
        ],
        [
          'The witness provides a complete passenger list for the train.',
          'Meed describes the experience of her family. The interview gives no complete list of the people aboard.',
        ],
        [
          'Meed’s testimony records a family’s experience of a forced deportation and recalls a message from the assembly point.',
          'The description attributes the account to the witness and makes the coercion clear.',
        ],
      ],
      question: 'Which description preserves the source of the evidence?',
      answer: 2,
      task: 'Write a short archive note naming the witness, her relationship to the people she describes and the perpetrators of the deportation. Distinguish her memory of the message from the museum’s historical context. Use the written summary if you prefer.',
      example:
        'Vladka Meed, a member of the Jewish underground in Warsaw, recalls trying to help her mother and younger brother when German authorities forced them from the ghetto. She remembers a note from her brother about hunger and departure. The museum identifies their destination as Treblinka, a killing centre where German personnel murdered Jewish deportees. The record is Meed’s later testimony. I would preserve the relationship between the family members in the catalogue so a reader could find the account through their history as well as through the place.',
    },
  },
  'connect-deportations': {
    title: 'What a catalogue must make clear',
    sections: [
      {
        title: 'A name for a crime',
        paragraphs: [
          'In October 1941 German authorities began a series of deportations of Jews from the Greater German Reich. The date belongs to a specific sequence of events. A record of the mass deportations from the Warsaw ghetto in 1942 belongs to another. A catalogue that groups both under a general heading still needs the place, date and responsible authorities for each entry.',
          'The Holocaust Memorial Museum explains that the perpetrators used language of resettlement to conceal murder. A historian may need to preserve the wording of a document to study that deception. A catalogue can give the original words in a clearly attributed field and describe the event in the historian’s own language.',
          'A person searching for a family member needs to know which document the archive holds.',
          'For a record from Warsaw, the museum supplies dates for the mass deportations from 22 July to 21 September 1942. These dates help a researcher place an undated reference to the summer. They cannot assign an individual to a particular transport without a more specific link. Naming the place and sequence helps keep the search open. A train schedule, a witness’s testimony and a later chronology give different kinds of evidence. Each can establish something important without supplying a complete list of people.',
        ],
        sources: [
          ['deportations', 1],
          ['deportations', 3],
        ],
      },
      {
        title: 'The purpose of a different record',
        paragraphs: [
          'In the United States census of 1890, instructions told enumerators how to record usual residence on a particular day. A person who died between that day and the visit could remain in the list. For a family historian this is a reason to consult the instructions before interpreting an entry as evidence that someone was alive on the day of the visit.',
          'The purpose and consequences of this count differ fundamentally from those of Nazi deportation records. The census instructions defined a population for enumeration. Nazi authorities used administrative records in the persecution and murder of Jewish people. A shared task for the reader is to identify who created the record and what actions it served.',
          'A description should also distinguish a gap in the record from a claim about a person. A missing name can have several explanations. In a history of persecution, treating silence as evidence of safety could erase a person from the history a family is trying to recover.',
        ],
        sources: [
          ['census', 2],
          ['census', 1],
        ],
      },
    ],
    exercise: {
      title: 'Two records with different purposes',
      rows: [
        ['Census', 'The 1890 instructions specify usual residence on 1 June.'],
        [
          'Deportation',
          'German authorities used language of resettlement to conceal forced deportations and murder.',
        ],
        ['Testimony', 'A witness describes the loss of family members in the Warsaw ghetto.'],
      ],
      choices: [
        [
          'Treat official descriptions as complete explanations of events.',
          'The census rule needs context. The perpetrators’ wording concealed the purpose of the deportations.',
        ],
        [
          'Identify the purpose and author of each record and explain the coercion behind the deportation.',
          'This preserves the distinct histories and makes the deception legible.',
        ],
        [
          'Treat a missing name as proof that someone was safe.',
          'An incomplete record cannot establish a person’s fate.',
        ],
      ],
      question: 'Which approach should guide the catalogue?',
      answer: 1,
      task: 'Give each record a separate catalogue entry. State who created it, what it establishes and what a researcher would need to check next. Explain why the wording of the deportation entry matters to a family searching the archive.',
      example:
        'The United States Census Office issued instructions for enumerating residents as of 1 June 1890. I would check the date of a visit before using a household entry to describe who was present. For the Warsaw record I would identify German SS and police units and their auxiliaries as perpetrators of forced deportations of Jews to Treblinka in 1942. I would identify the witness separately and preserve the family relationships described in the testimony. A search under the perpetrators’ euphemism alone could hide the nature of the crime from a family seeking a clear account.',
    },
  },
  'field-census': {
    title: 'How many houses are under one roof?',
    sections: [
      {
        title: 'The work of defining a dwelling',
        paragraphs: [
          'An enumerator walks along a street in 1890. One building contains many families. Another is a row of houses under a single roof. A room above a workshop has become a home. The worker must assign a dwelling number to each place that meets the rules of the census.',
          'The instructions give examples. A tenement with many families counts as one dwelling. Houses under a common roof with their own front doors count separately. A room above a warehouse can count if someone lives there. A wholly uninhabited dwelling is left out.',
          'A historian of housing can see the difference by drawing two maps of a street. A planner who counts only buildings would put one mark on a row with a shared roof. An enumerator who counts separate front doors could put several marks there. Both might have walked the entire street carefully. Their maps would differ because of the question each person was trying to answer. A street with six families could have a single dwelling or several. A rise in the number of dwellings might reflect new construction. It might also reflect a change in the way doors and shared buildings were counted.',
        ],
        sources: [['census', 2]],
      },
      {
        title: 'The first family carries the total',
        paragraphs: [
          'The worker gives each dwelling a number in order of visitation. A separate sequence identifies families. When several families share a dwelling, the first family’s schedule carries both totals. Inquiry B counts families and explicitly calls for an X on the later schedules. Inquiry C counts people and tells the worker to enter the total only once.',
          'That choice makes sense when the forms stay together. A clerk who adds the totals gets the number of people once. If the first schedule disappears, the remaining pages may still give individual names. A reader looking only at the total fields could miss a whole building.',
          'The tabulating machinery associated with Herman Hollerith offered a way to count many records. The result depended on the information people entered before any card reached the machine. A dwelling number and a family number answer different questions. The worker who used one in place of the other could produce a table that looked exact and described the wrong unit.',
          'An enumerator could also find a family in the same dwelling as a person listed as a boarder or servant. The instructions include such residents in the count. A family schedule therefore tells us about the unit the census used to organise people. It can include relationships that a reader looking only for parents and children would overlook.',
        ],
        sources: [
          ['census', 2],
          ['census', 1],
        ],
      },
    ],
    exercise: {
      title: 'Count a street according to the instructions',
      rows: [
        ['Tenement', 'In a practice street one building contains four families.'],
        ['Row', 'Three occupied houses under one roof each have a separate front door and one family.'],
        ['Workshop', 'One family lives above a warehouse. An empty cottage stands beside it.'],
      ],
      choices: [
        [
          'Four dwellings and eight families.',
          'Counting the tenement, row, warehouse and empty cottage as four buildings misses the separate front doors.',
        ],
        [
          'Five dwellings and eight families.',
          'There is one tenement, three houses and one occupied room above the warehouse.',
        ],
        [
          'Eight dwellings and eight families.',
          'The four families in the tenement share one dwelling under the instructions.',
        ],
      ],
      question: 'How many dwellings and families should the enumerator record?',
      answer: 1,
      task: 'Number the dwellings and families in order. Use nine people across the four families in the tenement. Show the entries for inquiry B on all four schedules and identify where the total for inquiry C belongs. Then describe the effect of losing the first family’s schedule.',
      example:
        'I assign dwelling 1 to families 1 through 4, dwellings 2 through 4 to families 5 through 7 and dwelling 5 to family 8. The empty cottage receives no number. The first schedule for dwelling 1 records four families and nine people. The entries for B are 4, X, X and X. The total of nine people goes in C on the first schedule only. Losing the first schedule would remove the total for the tenement and its first family’s individual entries. I would keep the other schedules and identify the missing total as unknown until I could find a separate record.',
    },
  },
  'connect-census': {
    title: 'A total that belongs in one place',
    sections: [
      {
        title: 'What an X can mean',
        paragraphs: [
          'An X in inquiry B on the second family’s schedule in the 1890 census shows that the family count belongs on an earlier form. The same mark on the first schedule would raise a question. The reader needs the position of each form within a group to interpret the mark.',
          'Imagine a clerk transferring information to a punched card. If an X becomes a zero, the card can give the impression that the house had no families. If the clerk copies the total onto every card for the dwelling, a later addition can multiply the number of families. A form designed to avoid double counting can lose that protection during transcription.',
          'The solution begins with a rule about the unit of observation. A record of a person needs a way to identify the dwelling. The family schedules can share a dwelling identifier even though the totals appear only once. The clerk also needs to preserve the difference between an X and an equals sign, which marks an answer the enumerator could not obtain.',
          'Now ask what happens if the name of a resident is legible and the number of the house is damaged. The reader might find the same dwelling number in the margin of a neighbouring form. A run of consecutive visits gives a clue about the sequence. The address or a description of the building would provide a stronger check on the proposed connection.',
        ],
        sources: [
          ['census', 2],
          ['census', 1],
        ],
      },
      {
        title: 'A boundary on a clay account',
        paragraphs: [
          'Turn to the photograph of the barley and emmer tablet at the Met. The boundaries between groups of signs give a reader a starting point for identifying entries. A researcher can record the position of a sign before deciding which quantity it belongs to.',
          'A damaged tablet may preserve part of a line and an intact number. If the missing sign named the commodity, the number might still be readable. A copy that fills the gap with a familiar commodity could make a guess look like an original entry.',
          'The comparison suggests a method for studying both records. Preserve the visible marks, the location of each entry and the reader’s interpretation separately. An X in a sequence of census forms can have a known purpose. A missing sign in clay may have disappeared through damage. A reader can use a rule to interpret the first mark and still need another copy to identify the lost sign.',
        ],
        sources: [['clay-accounts', 1]],
      },
    ],
    exercise: {
      title: 'Audit a transcription',
      rows: [
        [
          'Schedule 1',
          'A practice dwelling has two families. The first schedule records 2 in B and 7 in C.',
        ],
        [
          'Schedule 2',
          'Inquiry B contains an X. The total number of people in the dwelling appears only on schedule 1.',
        ],
        ['Clay', 'A broken entry shows a quantity of seven. The commodity sign is missing.'],
      ],
      choices: [
        [
          'One dwelling with two families and seven residents, plus a separate quantity with an unknown commodity.',
          'The X follows a rule for counting families. The clay record has a different kind of gap.',
        ],
        [
          'A dwelling total of fourteen and seven units of barley.',
          'The first result duplicates a shared total. The second supplies a commodity without evidence.',
        ],
        [
          'Zero residents on the second schedule and no entry for the clay.',
          'The X concerns the number of families in the dwelling. The surviving quantity on the tablet still matters.',
        ],
      ],
      question: 'What should a clerk preserve?',
      answer: 0,
      task: 'Design two records that let another reader recover the original evidence. Add a correction if the first schedule later proves to have read eight. Give an example of further evidence that could help restore the commodity on the tablet.',
      example:
        'I would assign one dwelling identifier to both schedules and store the total with the first one. I would preserve the X in B on the second schedule and record its meaning. A new reading of eight would replace the reported total in my working table while the correction log preserved seven and the reason for the change. For the tablet I would record seven and mark the damaged sign. A photograph made before the break could supply a reading. A similar tablet could suggest a possible commodity, with less certainty.',
    },
  },
  'field-voting': {
    title: 'A campaign in several legislatures',
    sections: [
      {
        title: 'Why some states changed first',
        paragraphs: [
          'The United States National Archives places two dates far apart in its history of the Nineteenth Amendment. A proposal reached Congress in 1878. Ratification came in 1920. What were campaigners doing during the forty-two years between those events?',
          'Some concentrated on state legislation. By 1912 nine western states had adopted measures for women’s suffrage. A victory in one state could change the people who helped choose representatives there. It could also give campaigners elsewhere an example to cite.',
          'Others challenged restrictions in the courts or used public demonstrations. A legal case could make the wording of a particular rule visible. A march could show that many people cared about changing it. A campaign that used both approaches could reach audiences with different powers to act.',
          'A vote in a state legislature affected a particular electorate. A constitutional amendment could restrict the actions of the federal government and every state. The two strategies could reinforce one another. A person who voted in a state election might help choose representatives who later had a say in a national proposal. The sequence of decisions gave campaigners several places to press their case.',
        ],
        sources: [['voting', 1]],
      },
      {
        title: 'The sequence of national decisions',
        paragraphs: [
          'By 1916 many major suffrage organisations had gathered behind the goal of a constitutional amendment. New York adopted women’s suffrage in 1917. President Woodrow Wilson came to support the amendment in 1918. The House of Representatives passed the proposal on 21 May 1919 and the Senate followed two weeks later.',
          'The national proposal had to travel back to the states. The representatives who voted in Washington could support the measure, but legislatures in the states still had to act on it. An organiser following the campaign would have a reason to keep two lists of names and two calendars of meetings. Tennessee’s ratification in August 1920 supplied the thirty-sixth state. A historian studying the campaign could use the vote in Congress to identify a change in national politics. A historian studying the amendment’s adoption would also need the decisions of the states.',
          'A voter in Florida faced another set of decisions at the local level. Mary McLeod Bethune’s registration drive in September 1920 gives us a way to see the difference between a constitutional victory and the work of exercising a right. A campaign could succeed in one legislature and still have to confront intimidation at the registration office.',
        ],
        sources: [
          ['voting', 1],
          ['voting', 2],
        ],
      },
    ],
    exercise: {
      title: 'A timeline of public action',
      rows: [
        ['State action', 'New York adopts women’s suffrage in 1917.'],
        ['Congress', 'The House and Senate approve the proposal in 1919.'],
        ['Ratification', 'Tennessee becomes the thirty-sixth state to ratify in August 1920.'],
      ],
      choices: [
        [
          'The New York vote in 1917.',
          'This was a state change that preceded approval of the national proposal.',
        ],
        [
          'The House vote in May 1919.',
          'The Senate and state legislatures still had decisions to make.',
        ],
        ['The Tennessee ratification in 1920.', 'This supplied the required number of state approvals.'],
      ],
      question: 'Which event completes the sequence required for adoption of the amendment?',
      answer: 2,
      task: 'Make a timeline with one lane for state laws, one for the federal proposal and one for local organising. Put Bethune’s campaign in the last lane. Explain how the three kinds of action could influence one another. Identify one claim that the dates alone cannot establish.',
      example:
        'I place New York in the state lane, congressional approval in the federal lane and Tennessee’s ratification at the point where those two processes meet. Bethune’s drive follows in September. State victories could encourage national campaigners, and the amendment could give local organisers a new basis for demanding registration. The dates tell us when these decisions were made. They cannot establish which argument persuaded a particular legislator or how many women voted in Florida.',
    },
  },
  'connect-voting': {
    title: 'A public decision and a private cost',
    sections: [
      {
        title: 'Taking part in a meeting',
        paragraphs: [
          'An Athenian citizen might make a decision in the Assembly, sit as a juror or serve on a council. A historian who says that a citizen took part in politics needs to specify the occasion. The choice of participants, their responsibilities and the time they had to spend away from other work could differ.',
          'The account of Pericles introducing pay for jury service suggests a question about the cost of attendance. A payment could help a citizen who depended on daily earnings. A public decision about wages might therefore alter who could appear in court. It would leave the rule of citizenship in place.',
          'Think about a resident who worked in the same market and lacked the right to serve. Covering a day’s wages would make little difference to that person’s eligibility. The price of attending a meeting and the right to enter it are separate obstacles.',
          'A speech in favour of jury pay could appeal to the fairness of the arrangement. A critic might argue that the payment changed the balance of power in the courts. The account of rivalry between Pericles and Cimon gives us a reason to consider whose interests a new rule served.',
        ],
        sources: [
          ['athens', 1],
          ['athens', 2],
        ],
      },
      {
        title: 'Registration in Florida',
        paragraphs: [
          'In September 1920 Mary McLeod Bethune organised a campaign to register Black women in Florida. Threats from the Ku Klux Klan made the decision to appear at a registration office a matter of personal risk. A right recognised by the Constitution could be difficult to exercise in a place where people faced intimidation.',
          'A list of registered voters gives us the names of people who completed one part of the process. Someone who chose another route home after receiving a threat might never appear. A record of a meeting called by an organiser could help explain the barriers that a registration list leaves out.',
          'Compare the information needed to investigate each case. A researcher in Athens might look for evidence of payments and attendance in the courts. A researcher in Florida might look for accounts of what happened outside a registration office. Both need to identify the people who could take part and the people for whom participation carried a cost.',
        ],
        sources: [
          ['voting', 2],
          ['voting', 1],
        ],
      },
    ],
    exercise: {
      title: 'A change in the cost of participation',
      rows: [
        [
          'Athens',
          'In a practice example a citizen loses 5 units of earnings during jury service and receives a payment of 3.',
        ],
        ['Eligibility', 'A second resident has the same earnings but lacks the right to serve.'],
        ['Florida', 'A participant describes a threat on the way to a registration office.'],
      ],
      choices: [
        [
          'A payment can reduce one cost while leaving eligibility and intimidation as separate issues.',
          'The first citizen still loses two units. The second resident and the Florida participant face different barriers.',
        ],
        [
          'Payment gives both residents the right to serve.',
          'Compensation changes the cost of attending. The eligibility rule remains.',
        ],
        [
          'The Florida account establishes the number of people deterred.',
          'One person’s account identifies a threat without measuring its reach.',
        ],
      ],
      question: 'Which claim fits the evidence?',
      answer: 0,
      task: 'Calculate the citizen’s net cost if the payment rises to five. Explain why a higher payment would leave the second resident’s position unchanged. Write a question for a Florida archive that asks about the experience of people missing from a registration list.',
      example:
        'At a payment of three the citizen loses two units. At a payment of five the lost wages are covered, although travel could still cost time or money. The second resident lacks the right to serve. Raising the payment cannot change that rule. I would ask whether the archive holds letters from people who intended to register but turned back after threats. Such testimony could reveal what happened before an official made any entry in the register.',
    },
  },
  'field-photograph': {
    title: 'How a print preserves a change',
    sections: [
      {
        title: 'Follow the image back to film',
        paragraphs: [
          'Dorothea Lange used a Graflex camera for the Nipomo series. The original negatives were four by five inches. A reader looking at a photograph on a screen is several steps away from that piece of film. A print could have been made from it, a copy negative from the print and a digital file from either.',
          'Each step matters when a detail has changed. A print made before someone altered a negative can preserve an earlier version of the scene. A later copy of that print can keep the original detail visible even after the negative has changed. A digital file can therefore preserve evidence of an earlier stage than the film negative now in the collection.',
          'Look at the reproduction numbers for the familiar portrait. The Library of Congress identifies the retouched image as LC-USF34-9058-C. The digital file made from a print has the number LC-DIG-ppmsca-12883. A reader can now ask for the same versions even if a website changes its order of display.',
        ],
        sources: [
          ['photograph', 1],
          ['photograph', 2],
        ],
      },
      {
        title: 'The history of a caption',
        paragraphs: [
          'The two entries give much the same description of the mother and the circumstances of the family. Nothing in the short caption tells a reader to look for a change at the edge of the picture. A caption can remain stable while the image changes.',
          'Now open the entry for image 5. The Library records a copy negative and gives a number for an original that is missing. That number can help a researcher recognise an older reference in a letter, a publication or another archive. The original can still have a history in the catalogue.',
          'This is one reason to preserve an old identifier when a collection acquires a new copy. A researcher who finds the old number in a newspaper can follow it to the surviving version. A catalogue that silently replaces one number with another could make that trail much harder to follow.',
          'A good description of the series needs to tell readers what they are seeing. The photograph can represent an encounter in 1936. The particular version in front of a reader can also represent choices made by someone who printed, altered or preserved the image later.',
        ],
        sources: [
          ['photograph', 2],
          ['photograph', 3],
        ],
      },
    ],
    exercise: {
      title: 'Identify the version',
      rows: [
        [
          'Entry 1',
          'LC-USF34-9058-C is a film negative associated with the retouched version of the portrait.',
        ],
        ['Entry 1a', 'LC-DIG-ppmsca-12883 is a digital file from a print that preserves the thumb.'],
        [
          'Entry 5',
          'LC-USZ62-58355 identifies a copy negative. The original negative was declared missing.',
        ],
      ],
      choices: [
        ['Entry 1, because the material is film.', 'The surviving negative has been altered.'],
        [
          'Entry 1a, because the print preserved the detail.',
          'The history of the print makes the earlier detail visible in the digital file.',
        ],
        ['Entry 5, because it is a copy negative.', 'This entry belongs to a different exposure.'],
      ],
      question: 'Which record would you consult first to inspect the detail before retouching?',
      answer: 1,
      task: 'Make a record for a researcher comparing the two versions of the familiar portrait. Include both identifiers, the material and the detail at issue. Explain how a later copy could preserve an earlier appearance. Add a question about the history of the caption.',
      example:
        'I would list LC-USF34-9058-C as the retouched film negative and LC-DIG-ppmsca-12883 as the digital file from a print. The print preserves a thumb at the edge of the image. A print made before the negative was altered could retain the earlier appearance when someone digitised it later. I would ask when the shared caption was written and whether a publication used it with both versions. Repeating the description could obscure the change in the image.',
    },
  },
  'connect-photograph': {
    title: 'A picture of several discoveries',
    sections: [
      {
        title: 'What a plate can bring together',
        paragraphs: [
          'A photograph of stone tools can make objects from different finds look like a single set. The Smithsonian’s image of material from Nyayanga brings together examples of tools associated with the Oldowan. A reader can compare shapes and recognise a striking tool, a core and smaller pieces. A historian still needs to know when and where each piece was recovered.',
          'The excavation at Gona offers an example of the stronger claim that comes from a physical relationship. If a flake fits a scar on a core, the two pieces were once joined. A photograph that places a flake beside a core can suggest a comparison. To demonstrate a fit, an investigator would need to examine the surfaces or a sufficiently detailed record of their shape.',
          'The difference is important because the arrangement of a photograph can look persuasive. A person who puts the pieces in a neat row has made a choice about how the reader will see them. The source of that arrangement lies in the making of the picture.',
          'A photographer could place a scale beside the objects. That would help a reader compare their actual sizes. It would still leave the distance between them at the excavation unknown. The scale on a photograph and the scale on a plan of a site serve different purposes.',
        ],
        sources: [
          ['reading-traces', 3],
          ['reading-traces', 4],
        ],
      },
      {
        title: 'A series made from several exposures',
        paragraphs: [
          'The Library of Congress presents several pictures from the encounter at Nipomo. In one version the thumb at the edge of the familiar portrait remains visible. A second version preserves the result of retouching. A wider view shows more of the shelter.',
          'These images offer two kinds of comparison. Looking at the versions of the portrait can help a reader identify a change within one photograph. Looking at different exposures can reveal what the photographer chose to include at another moment.',
          'Now ask what the order of presentation does. A series that begins with the close view may lead readers to treat the wider view as background. A series that begins with the shelter may give them a different impression of the family’s circumstances. To establish the order of the exposures, a historian needs evidence beyond the order of the catalogue.',
        ],
        sources: [
          ['photograph', 1],
          ['photograph', 2],
        ],
      },
    ],
    exercise: {
      title: 'Three relationships between images',
      rows: [
        ['Portrait', 'Entries 1 and 1a show versions of one exposure.'],
        ['Shelter', 'A wider image shows the same family from another viewpoint.'],
        ['Stone plate', 'A photograph places several objects near one another for comparison.'],
      ],
      choices: [
        [
          'The flake came from that particular core.',
          'A physical fit or another direct connection would support the claim.',
        ],
        [
          'The two versions of the portrait differ at the edge.',
          'A viewer can compare that detail in the two reproductions.',
        ],
        [
          'The wider picture includes more of the shelter.',
          'That difference is visible across the two views.',
        ],
      ],
      question: 'Which claim requires evidence beyond the arrangement of the photograph?',
      answer: 0,
      task: 'Make a three-row catalogue for the two versions, the wider exposure and the stone plate. Write down one relationship visible in each comparison and one that needs another source. Explain how you would change the order of the display to help a new reader.',
      example:
        'I would begin with the shelter and then show both versions of the close portrait side by side. A viewer can see how the frame narrows and how one detail changes. The catalogue identifies retouching and the history of the reproductions. On the stone plate I would label the types of objects and state that the arrangement is for comparison. An excavation plan or a documented fit would help establish a physical relationship. The order of the display is my choice as an editor.',
    },
  },
  'build-signals': {
    title: 'Twenty seconds on the radio',
    sections: [
      {
        title: 'What a listener cannot see',
        paragraphs: [
          'A producer gives you twenty seconds to explain an event in the campaign against the salt laws. You have a chronology of the march and two photographs. One shows Sarojini Naidu greeting Gandhi at Dandi. The other shows Gandhi gathering salt at Bhimrad, with Mithuben Petit and Manilal present.',
          'A listener cannot see either image. An opening such as “Here he is gathering salt” leaves the audience to guess the person, place and date. A carefully chosen verb can do more. “Gandhi broke the salt law at Dandi on 6 April 1930” gives the listener a particular event. The photograph of the later act needs its own place in the report.',
          'Read the script aloud. A name that looks short on paper may take time to pronounce carefully. A listener who misses a date cannot turn back the page. Leave space for a pause between the two events.',
          'A producer can try two openings. One begins with the date and places the listener in the chronology. The other begins with the act and gives the date a moment later. Read both to a partner. Ask which version made the difference between the two places easier to remember.',
        ],
        sources: [
          ['salt-march', 1],
          ['salt-march', 2],
        ],
      },
      {
        title: 'Build a record for the next producer',
        paragraphs: [
          'A photograph of a microphone in a BBC studio can tell us something about the equipment used to make a broadcast. A script can tell us what a producer intended listeners to hear. A recording could reveal whether a speaker changed a word or left out a sentence.',
          'Your project needs a record of those differences. Keep the written script and the dated sources. If you record a reading, write down the time of the final version and keep a transcript. A second producer should be able to identify the exact image that prompted a sentence.',
          'A script with a source note also gives the speaker a way to check a name before reading. Compare the spelling in the source with your own transcript. Mark any pronunciation you need to practise. A reader who hears a familiar name incorrectly can lose the thread of the story even when the date is right.',
          'Now test your report on someone who has never seen the photographs. Ask them to describe what happened at each place. If they place the later image at Dandi, listen to the transition between sentences. A small change in the order of the words could help.',
        ],
        sources: [
          ['broadcast', 1],
          ['salt-march', 2],
        ],
      },
    ],
    exercise: {
      title: 'Fit the script to the time',
      rows: [
        ['Time', 'A practice studio allows twenty seconds, including a two-second pause.'],
        ['Delivery', 'The reader speaks at 120 words a minute.'],
        ['Sources', 'The dated events at Dandi and Bhimrad are three days apart.'],
      ],
      choices: [
        ['Forty words.', 'This uses all twenty seconds and leaves no time for the pause.'],
        ['Thirty-six words.', 'Eighteen seconds at two words per second allows thirty-six words.'],
        ['Twenty words.', 'This would assume one word per second and no pause.'],
      ],
      question: 'How many words can the reader deliver at that rate?',
      answer: 1,
      task: 'Write a script within the limit. Read it aloud and mark the pause. Add a production note naming the sources for the dates and the images. Explain what you would shorten if a reader needed more time for the names.',
      example:
        '“On 6 April 1930 Gandhi broke the British salt law at Dandi. Sarojini Naidu greeted him there. Three days later, a photograph shows him gathering salt at Bhimrad.” I would pause after “there” and check the timing aloud. My note links the chronology to Dandi and Karlekar’s essay to the two images. If the reading ran long, I would remove the second sentence before cutting either place name. The listener needs both locations to distinguish the events.',
    },
  },
  'revise-signals': {
    title: 'Give the listener a way back to the story',
    sections: [
      {
        title: 'A search that fails',
        paragraphs: [
          'A reader searches your catalogue for the collection of seawater in Bombay. The result is empty. Your report mentions Dandi and Bhimrad. The word “salt” appears several times, but the people who organised other actions have no entry of their own.',
          'The issue is partly the script and partly the catalogue. A short broadcast cannot name every participant. A catalogue can give a listener routes into a longer history. A person searching for Kamaladevi Chattopadhyay should be able to find the account of her work in Bombay. A person searching for Wadala should be able to distinguish the demonstration at the depot from gathering water at Chowpatty.',
          'Begin with a pair of records that use the same fields. Give each a place, a date or date range, an action, a participant and a source. Where a date remains uncertain, describe the period the evidence supports.',
          'Try a second search using only a verb. Someone interested in the making of salt may type “evaporating” or “collecting”. A record that gives the full action would help that reader find the account. An entry that contains only a person’s name and the title of the campaign leaves the connection harder to discover.',
        ],
        sources: [
          ['salt-march', 2],
          ['salt-march', 1],
        ],
      },
      {
        title: 'Describe what is actually available',
        paragraphs: [
          'The Library of Congress guide to Lange’s photographs identifies particular copies and versions. A name for the whole series helps readers find the collection. The reproduction numbers let them return to individual images. Give your broadcast the same kind of precision.',
          'A report can have a title for listeners and a record for researchers. The title can describe the main event. The record can identify a particular recording or script and give the source of a detail. If you changed the script after a reader’s objection, preserve the earlier wording with the date of revision.',
          'Ask another person to search by an action and by a name. Ask what they would expect to hear when they open the result. If the broadcast mentions only the march and the catalogue promises a report from Bombay, either add the missing sentence or describe the Bombay material as a related source.',
        ],
        sources: [
          ['photograph', 2],
          ['broadcast', 1],
        ],
      },
    ],
    exercise: {
      title: 'Two search results',
      rows: [
        ['Record A', 'Dandi, 6 April 1930. Gandhi breaks the salt law. Naidu greets him.'],
        ['Record B', 'Bombay, April 1930. Chattopadhyay organises volunteers to collect seawater.'],
        ['Script', 'The initial recording describes Dandi and a later photograph from Bhimrad.'],
      ],
      choices: [
        [
          'Add a separate entry for the Bombay action and identify whether the recording mentions it.',
          'The listener can find the source and distinguish it from the contents of the broadcast.',
        ],
        [
          'Move the Bombay action into the Dandi entry under 6 April.',
          'That invents a shared date and place.',
        ],
        [
          'Delete the names and use only the heading “Salt”.',
          'The heading would hide the distinction between organisers and actions.',
        ],
      ],
      question: 'Which revision gives a listener the clearest access to the Bombay story?',
      answer: 0,
      task: 'Write a revised script that identifies the work in Bombay. Test it aloud. Give the two records search terms and identify a detail that belongs only in the catalogue. State what changed after the reader’s objection.',
      example:
        '“Gandhi broke the salt law at Dandi on 6 April 1930. In Bombay, Kamaladevi Chattopadhyay organised volunteers who collected seawater to make salt.” I would test the names aloud and leave a pause between the two places. My first record uses “Dandi” and “breach of salt law”. My second uses “Bombay”, “Chattopadhyay” and “seawater”. I would give the precise source for each photograph in the catalogue. The revised report now names a separate action that listeners can find without searching for Gandhi.',
    },
  },
}
