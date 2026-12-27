import type { Seminar } from './types.ts'

export const industry: Record<string, Seminar> = {
  'field-steam': {
    title: 'An old design in a newer machine',
    sections: [
      {
        title: 'What survives of a pump?',
        paragraphs: [
          'A visitor to the Science Museum can study an atmospheric engine built in 1791 by Francis Thompson. Its design goes back to Thomas Newcomen’s work at the beginning of the eighteenth century. The surviving engine gives us a chance to ask how much a design can change while people continue to call it by the same name.',
          'Look at the beam. In an earlier engine a carpenter could make it from timber. The example in the museum has a cast-iron beam. A foundry could supply a different material for a part that still did much the same job. A drawing of the engine’s motion might show no difference at all.',
          'The engine last worked at Pentrich in Derbyshire. Its present setting includes material taken from the engine house there. A photograph of the display can help us recognise the relationship between the machine and its building. A historian interested in the first engine near Dudley in 1712 would have to keep the later date and the reconstructed setting in view.',
        ],
        sources: [
          ['steam', 3],
          ['steam', 1],
        ],
      },
      {
        title: 'A different job for the beam',
        paragraphs: [
          'At the Soho works in Birmingham the Boulton and Watt engine of 1788 supplied turning motion for metal polishing. The museum calls it the Lap engine after that work. The beam still moved up and down. A mechanism had to turn that motion into a rotation that could drive machinery.',
          'A polishing tool needed a reasonably steady speed. A device called a centrifugal governor helped control the engine. As the shaft turned faster, rotating weights moved outward. Their movement could reduce the supply of steam and slow the engine. When the speed fell, the mechanism could admit more steam. This gave the machine a way to respond to a change in load.',
          'The museum records seventy years of service at the works. A machine that lasted that long could outlive many of the people who learned to use it. A maintenance record might reveal whether its long life depended on continual repairs or on parts that rarely needed attention.',
        ],
        sources: [['steam', 4]],
      },
    ],
    exercise: {
      title: 'Date the machine and the idea',
      rows: [
        ['Dudley', 'The first Newcomen engine was erected near Dudley in 1712.'],
        ['Birmingham', 'The Lap engine was built in 1788 and served the Soho works for seventy years.'],
        [
          'Pentrich',
          'The surviving atmospheric engine was built in 1791 and later reassembled with material from its last engine house.',
        ],
      ],
      choices: [
        [
          'The surviving atmospheric engine is the original 1712 machine.',
          'Its builder and date belong to a later generation of the design.',
        ],
        [
          'The Lap engine predates the surviving atmospheric engine by three years.',
          'The older design lineage can have a later surviving example.',
        ],
        [
          'All atmospheric engines disappeared before rotative engines were built.',
          'The dates show that people built both kinds in the same period.',
        ],
      ],
      question: 'Which timeline fits the museum records?',
      answer: 1,
      task: 'Draw a timeline of the three dates. Add the approximate end of the Lap engine’s service if it began in 1788. Write a museum caption explaining why an earlier design could remain useful beside a newer one. Name one record that could confirm the end date.',
      example:
        'My timeline begins with the Newcomen design in 1712, then places the Lap engine in 1788 and Thompson’s atmospheric engine in 1791. Seventy years from 1788 gives about 1858. A pump that lifted water could continue doing useful work while a different engine supplied rotation for metal finishing. The two machines answered different needs. I would look for the last entry in the factory maintenance book or an account of the engine’s removal before treating 1858 as an exact end date.',
    },
  },
  'connect-steam': {
    title: 'Where did the saved energy go?',
    sections: [
      {
        title: 'Measure a job before measuring a saving',
        paragraphs: [
          'James Watt’s separate condenser changed the amount of fuel an engine needed to do a given amount of work. The Science Museum describes a large drop in coal consumption. A mill owner deciding whether to adopt the design would want to know what work the older engine did and how often it ran.',
          'A machine that used less coal for each pumping stroke could be put to work for longer. A business could also expand production. A comparison of coal deliveries before and after the change would then tell us about the factory as a whole. A comparison of fuel per unit of output would tell us about the cost of the job.',
          'The distinction matters to a town near the works. More production could support new jobs and increase the demand for fuel. A household living near a coal yard would have a reason to care about total deliveries as well as the efficiency of each engine.',
        ],
        sources: [
          ['steam', 1],
          ['steam', 4],
        ],
      },
      {
        title: 'The other equipment behind a request',
        paragraphs: [
          'A data centre offers another way to study the problem. The International Energy Agency estimates that servers account for about sixty percent of electricity use in modern data centres on average. Storage and networking take additional shares. Cooling can account for a much larger or smaller portion depending on the facility.',
          'A visitor measuring the power drawn by a single server could miss the work of the cooling equipment. A manager who reduced the power used by a processor might also reduce the heat that the cooling system had to remove. The building meter would capture both changes. A count of completed jobs would supply the other half of the comparison.',
          'The US study of data centre energy use draws on models of how equipment operates. A server can consume power while waiting for work. If more requests arrive during that period, the energy attributed to each request can fall because the same baseline is shared among more jobs.',
          'The comparison with steam power turns on a question about measurement. Are we counting the energy used by a machine, the energy used by a whole site or the energy needed to complete a particular job?',
        ],
        sources: [
          ['energy', 1],
          ['energy', 2],
        ],
      },
    ],
    exercise: {
      title: 'A site with a fixed overhead',
      rows: [
        [
          'Before',
          'In a teaching example 100 jobs use 400 energy units at the machines. Support equipment uses another 200.',
        ],
        [
          'After',
          'The site completes 200 jobs using 600 units at the machines. Support equipment still uses 200.',
        ],
        ['Boundary', 'Count the energy used by the whole site over each period.'],
      ],
      choices: [
        [
          'Energy per job falls from six to four units while total use rises.',
          'The totals are 600 and 800. The number of jobs doubles.',
        ],
        [
          'Total use falls because each job is cheaper.',
          'More work can outweigh the saving on each job.',
        ],
        [
          'Energy per job remains at four because the support equipment is fixed.',
          'A fixed cost spread across different numbers of jobs changes the per-job amount.',
        ],
      ],
      question: 'Which statement fits the data?',
      answer: 0,
      task: 'Calculate the change in machine energy per job and the change in total site energy. Write two sentences for a factory owner or data centre operator. Explain one additional measurement you would seek before attributing the change to a new design.',
      example:
        'The machines use four units per job before and three afterwards. That is a quarter less. The site as a whole uses 200 more units, a rise of one third. The new arrangement uses less energy for each completed job and more energy over the entire period. I would check whether the jobs were equally demanding and how much time the equipment spent idle. More work of the same kind could spread a fixed cost across more jobs. A different mix of tasks could also explain the change.',
    },
  },
  'field-haiti': {
    title: 'What an oath could promise',
    sections: [
      {
        title: 'Freedom before independence',
        paragraphs: [
          'In Saint-Domingue, people who had been forced to work on plantations rose against the system that held them in slavery. The revolt that began in 1791 changed what the French Revolution could mean in the Caribbean. An argument about rights in France became a struggle over who could claim those rights and who had the power to defend them.',
          'The abolition of slavery by the French National Convention in 1794 and the declaration of Haitian independence in 1804 mark different moments. The first changed the legal status of enslaved people under French authority. The second rejected the authority of France itself. The years between them give us a way to understand why people who had won freedom might still fear losing it.',
          'In 1801 a constitution associated with Toussaint Louverture sought to defend freedom while keeping a connection to France. The French captured him the following year. A person living through those events could have good reason to doubt that a promise made in Paris would protect a family in the Caribbean.',
        ],
        sources: [['haiti', 1]],
      },
      {
        title: 'A public commitment at Gonaïves',
        paragraphs: [
          'The document dated 1 January 1804 opens with an assembly of military leaders. In the English version preserved in British Admiralty records, the general in chief asks the others to swear that they will reject French rule. The list at the end gives names and ranks and includes the secretary Boirond Tonnerre.',
          'A different audience appears in the next part. Dessalines addresses the people of Haiti. He asks them to consider who will enjoy the fruits of their labour. He invokes the memory of absent relatives. An argument about who may govern the country becomes a question about what people have already lost and what they want to protect.',
          'A reader can study the oath as an act by the assembled leaders and the address as an appeal to a much wider public. The list of signatures reveals who appears in the first role. A family that heard the proclamation could have its own reasons for supporting independence. To recover those reasons we need to listen beyond the list.',
        ],
        sources: [['haiti', 2]],
      },
    ],
    exercise: {
      title: 'Two changes in authority',
      rows: [
        ['1794', 'The French National Convention abolishes slavery in the French colonies.'],
        ['1801', 'A constitution protects freedom while retaining a connection to France.'],
        ['1804', 'The generals at Gonaïves pledge to reject French rule.'],
      ],
      choices: [
        [
          'The constitution of 1801 ended French authority altogether.',
          'Its connection to France distinguishes it from the declaration of 1804.',
        ],
        [
          'The struggle for freedom included a later decision to end colonial rule.',
          'The three events distinguish legal emancipation, constitutional protection and independence.',
        ],
        [
          'The first decision came only after the generals assembled.',
          'Abolition in 1794 preceded the assembly by ten years.',
        ],
      ],
      question: 'Which claim makes sense of the sequence?',
      answer: 1,
      task: 'Write a timeline with one sentence about what each decision changed. Add an explanation of why the oath addresses future generations. Give a question about work or land that the declaration leaves open for a family living in Haiti.',
      example:
        'The 1794 decision abolished slavery under French authority. The 1801 constitution sought to protect freedom while retaining a political link with France. In 1804 the generals declared that Haiti would be independent. Their oath addressed future generations because the threat of renewed domination could outlast the people who had fought for freedom. A family might ask who would decide where its members worked and what part of their harvest they could keep. I would look for a local account of land and labour after independence.',
    },
  },
  'connect-haiti': {
    title: 'An act that others can repeat',
    sections: [
      {
        title: 'An oath and the people who hear it',
        paragraphs: [
          'At Gonaïves in 1804 the assembled generals declared their commitment to independence. The document makes a claim about the future. A person reading the oath could expect the signatories to defend that commitment. A person listening to the address that follows would hear a wider appeal to the people whose efforts made the revolution possible.',
          'Consider the work involved in communicating that decision. A reader could carry a printed declaration to another town. A speaker could repeat its words to people who had never seen the paper. Someone in a foreign office could translate it for readers with a different interest in the outcome.',
          'The survival of an English version in British records gives us evidence of that last audience. It leaves the experience of listeners in Haiti open. A historian would want to know how a village learned about the declaration and what its residents did with the news.',
        ],
        sources: [
          ['haiti', 2],
          ['haiti', 1],
        ],
      },
      {
        title: 'Salt moves from the coast to a kitchen',
        paragraphs: [
          'In India in 1930, Gandhi’s public defiance of the colonial salt laws gave people an action they could repeat. A person who lived near the sea might collect salt or evaporate seawater. Someone far from the original march could organise a meeting, carry a message or help distribute what others collected.',
          'Kamaladevi Chattopadhyay organised volunteers in Bombay. They gathered at beaches and used makeshift stoves. Avantikabai Gokhale helped organise salt making in several places. A photograph of women returning with vessels of seawater in Dadar gives a different view of the campaign from the image of a march leader at the shore.',
          'The Haitian declaration and the salt campaign arose from different struggles and used different means. The comparison concerns how a public act reached people who were elsewhere. An oath could be read aloud and carried across the sea. A protest could be repeated with household tools. An account of the first public act supplies only the beginning of either history.',
        ],
        sources: [
          ['salt-march', 1],
          ['salt-march', 2],
        ],
      },
    ],
    exercise: {
      title: 'How far did the action travel?',
      rows: [
        ['Haiti', 'The English translation survives in an Admiralty file from the Jamaica Station.'],
        ['India', 'A photograph shows women in Dadar returning with pots of seawater.'],
        [
          'Recollection',
          'An organiser describes gathering volunteers and making salt at several locations.',
        ],
      ],
      choices: [
        [
          'A copy of the Haitian declaration reached a foreign office.',
          'This supports circulation of a text. It leaves the reader’s actions open.',
        ],
        [
          'An organiser reports salt making at several locations.',
          'The report describes people carrying out related acts in more than one place.',
        ],
        [
          'The photograph proves that every household joined the protest.',
          'It documents a particular group at a particular place.',
        ],
      ],
      question: 'Which observation most directly supports a claim of repeated action?',
      answer: 1,
      task: 'Make a diagram for each case with separate lines for news and action. Give one example of evidence that would extend each line. Explain why the presence of a document in an official archive can tell us little about how ordinary people responded.',
      example:
        'I draw a line from the declaration to the British translation and a separate possible line to a public reading in a Haitian town. A local letter describing the reading would help trace that second route. In India I link news of the march with a reported gathering of volunteers in Bombay and mark the collection of seawater as an action. I would look for a participant’s account of how she learned about the protest. An office can preserve a document because officials wanted to monitor events. That reason may differ from the concerns of the people who heard it locally.',
    },
  },
  'field-cotton': {
    title: 'The school day and the mill day',
    sections: [
      {
        title: 'An inspector’s first question',
        paragraphs: [
          'A factory inspector arrives at a textile mill and asks a child how long the working day lasts. The answer matters. The first question for applying the 1833 Act might be about the child’s age. A limit that applied to a younger child could differ from the limit for an older worker at the same machine.',
          'The National Archives describes the employer’s responsibility for an age certificate. It also notes the requirement for schooling. Those provisions gave an inspector a reason to examine several records. A time book might give the hours that the mill claimed. An age certificate would help identify the relevant rule. Evidence of attendance at school could show how much of the day remained for education.',
          'Imagine a child who spends the whole day away from home. Work, meals, lessons and a long walk can occupy the same stretch of time. A family might describe a day of fourteen hours away from home. The mill might record nine hours at work. Both accounts could be accurate.',
        ],
        sources: [
          ['cotton', 2],
          ['cotton', 4],
        ],
      },
      {
        title: 'A witness who worked the hours',
        paragraphs: [
          'The report on Taylor, Ibbotson & Co. preserves a different kind of evidence. An inspector questioned boys about the hours they worked. Their accounts led him to examine the time book. The sequence matters. A record kept by the employer could omit something that the children remembered. A child might also have difficulty identifying the date of a particular shift.',
          'The account describes work beginning early on a Monday and continuing through the night into Tuesday, with breaks. Even without a complete timetable of meals, the report raises a question about night work. A rule against work during specified hours can be tested by evidence of work at one of those times. A rule about total hours requires another calculation.',
          'A history of the Act needs to ask how people could report a breach. A witness who feared losing a job might speak differently in front of a supervisor. The inspector’s choice of whom to ask and where to ask them could affect what appeared in the record.',
        ],
        sources: [
          ['cotton', 2],
          ['cotton', 3],
        ],
      },
    ],
    exercise: {
      title: 'A day away from home',
      rows: [
        [
          'Age',
          'A practice record identifies a child covered by the nine-hour daily and forty-eight-hour weekly work limits.',
        ],
        [
          'Day',
          'From 6 a.m. to 8 p.m. the child spends nine hours working, two at lessons and three on meals and travel.',
        ],
        ['Week', 'The same schedule applies on six days.'],
      ],
      choices: [
        [
          'The week exceeds the limit by six working hours.',
          'Six days of nine working hours give fifty-four. The time spent at school is separate.',
        ],
        [
          'Every day exceeds the work limit by five hours.',
          'That counts the whole period away from home as work.',
        ],
        [
          'The schedule meets both work limits.',
          'The daily limit alone cannot establish compliance across the week.',
        ],
      ],
      question: 'Which issue would the inspector find in this model?',
      answer: 0,
      task: 'Make a day plan that preserves the two hours of lessons. Adjust the six working days to fit both limits. Explain what a family might still find difficult about the revised schedule. Give one question to ask privately of the child.',
      example:
        'I would record eight working hours on each of six days, for forty-eight in the week. Keeping two hours for lessons and three for meals and travel leaves thirteen hours away from home each day. A family might still struggle to fit the journey and the lessons around a fixed shift. I would ask the child whether anyone expected work before the clock started or after it stopped. A schedule on paper gives us a rule to compare with the day the child actually experienced.',
    },
  },
  'connect-cotton': {
    title: 'Who controls the pace of work?',
    sections: [
      {
        title: 'A clock in a spinning mill',
        paragraphs: [
          'A mill clock can help a worker see when a shift ends. A supervisor can use the same clock to decide when someone is late. An inspector can use a record of the hours to test a legal limit. The clock makes a shared time visible. The power to decide what happens at that time belongs to particular people.',
          'In the factory inspector’s report, children described working through long stretches of time. A manager might count the hours for which the machinery ran. A worker might include a period spent clearing a fault after the machinery stopped. To compare their accounts, ask what each person counted as work.',
          'One reason to study the organisation of a textile mill is to find out who could change the pace. A stoppage could give one person time to rest and another person a task to complete before the next run.',
        ],
        sources: [
          ['cotton', 2],
          ['cotton', 3],
        ],
      },
      {
        title: 'A pattern prepared before the loom starts',
        paragraphs: [
          'A Jacquard loom gives a designer a way to specify a pattern on squared paper. A card maker transfers that pattern into holes. The loom reads the sequence of cards as the weaver works. A decision about the order of threads can be made well before the cloth appears.',
          'The museum’s set of cards in a wooden box suggests a further question. How did a workshop choose which designs to keep? A chain that could be reused saved time on a second order. A chain that needed frequent repair could become a cost for the person who maintained it.',
          'Imagine a customer asking for a change in the middle of a long run. A weaver might stop immediately to correct a small fault. A change to the design could require someone to prepare new cards. The time saved during weaving could become time spent preparing, inspecting or storing the record of the pattern.',
          'The shift of work from one stage to another matters to a history of skill. A person operating the machine, a designer and a card maker could have different reasons to welcome or oppose a change in production.',
        ],
        sources: [
          ['loom', 1],
          ['loom', 2],
        ],
      },
    ],
    exercise: {
      title: 'A shorter run and a longer preparation',
      rows: [
        [
          'Old process',
          'In a teaching workshop one order uses 2 hours of preparation and 8 hours of weaving.',
        ],
        [
          'New process',
          'Preparing a card chain takes 6 hours. Each order then needs 4 hours of weaving.',
        ],
        [
          'Repeat',
          'The same design is used for three orders with only one preparation in either process.',
        ],
      ],
      choices: [
        ['Four hours.', 'That is the saving in weaving on one order before accounting for preparation.'],
        ['Eight hours.', 'The old total is 26 hours and the new total is 18.'],
        [
          'Twelve hours.',
          'The weaving saving is twelve, but preparing the cards takes four additional hours.',
        ],
      ],
      question: 'How much time does the new process save across the three orders?',
      answer: 1,
      task: 'Calculate the labour for a single order and for the three repeated orders. Write an account from the viewpoint of the card maker and another from the weaver’s position. Name one decision about wages or deadlines that the totals leave open.',
      example:
        'One order takes ten hours in either process. For three orders the original process takes two plus twenty-four, while the new one takes six plus twelve. The card maker spends more time preparing the first order and gains a reason to preserve the chain. The weaver spends twelve fewer hours at the loom across the three runs. I would ask whether the workers received pay for preparation and repair as well as weaving. A shorter production time could give the workshop a gain while leaving one worker with less paid work.',
    },
  },
  'field-railway-time': {
    title: 'The person who carries the time',
    sections: [
      {
        title: 'The town clock and the railway clock',
        paragraphs: [
          'Imagine arranging to meet a friend outside a station in western England. You agree on noon. Your friend checks a town clock. You check the railway timetable. If the clocks follow different meridians, you have agreed on a word and still chosen two different moments.',
          'In the nineteenth century, railway companies had a practical reason to bring their schedules into agreement. A train could visit many towns in a day. The people directing its movement needed to compare departures and arrivals on a common basis. A town with little traffic through the station might have other priorities.',
          'The Science Museum Group’s railway dial carries a label that identifies the convention it displayed. The label helped a person who knew the difference between the two times. A visitor who had just arrived could still need someone to explain what the difference meant for catching the train.',
        ],
        sources: [
          ['railway-time', 2],
          ['railway-time', 1],
        ],
      },
      {
        title: 'Checking a clock at Greenwich',
        paragraphs: [
          'In 1852 the Royal Observatory installed a master clock and a connected clock at its gates. A visitor could see Greenwich Mean Time directly. People brought their own watches to check them and then used the watches to compare other clocks.',
          'Follow that journey. The visitor checks a watch at the gate, travels to a shop and asks the owner to compare the two instruments. If the shop clock differs from the watch, the owner can adjust it. If the visitor’s watch has gained time during the journey, the correction carries that error into the shop.',
          'A person selling accurate time would need to make the comparison often enough to keep the difference small. An observer could distinguish an error that stayed constant from one that grew by making two checks a day apart.',
          'A public standard therefore had a social history. People had to reach the reference, carry it away and persuade others to trust it. The clock at the gate made the first part of that work much easier.',
          'There was another way to carry the time. A connected clock could follow a master clock without needing a person to carry a watch between them. The instrument at the gate illustrates the principle. The visitor with a watch could take the comparison to places beyond the reach of that connection.',
        ],
        sources: [['railway-time', 3]],
      },
    ],
    exercise: {
      title: 'A watch reaches a second clock',
      rows: [
        ['Gate', 'In a practice example the visitor sets a watch to 12:00 at Greenwich.'],
        ['Journey', 'The trip takes two hours. The watch gains one minute each hour.'],
        ['Shop', 'On arrival the shop clock reads 14:00 and the watch reads 14:02.'],
      ],
      choices: [
        ['Advance the shop clock by two minutes.', 'That would copy the travelling watch’s error.'],
        [
          'Leave the clock as it is for this comparison.',
          'The correct time is 14:00. The watch gained two minutes during the journey.',
        ],
        [
          'Set the clock back by two minutes.',
          'The shop clock already agrees with elapsed time since the reference check.',
        ],
      ],
      question: 'Which instruction should the visitor give the shopkeeper?',
      answer: 1,
      task: 'Write a record of the comparison that includes the reference, elapsed time and watch error. If the visitor continues for another three hours, predict the watch reading. Explain how a railway station could use two independent checks to avoid copying one person’s error.',
      example:
        'I record a check at Greenwich at noon and arrival at the shop at 14:00. The travelling watch is now two minutes fast. Three more hours bring the true time to 17:00 and the watch to 17:05 if the rate stays constant. I would ask the station to compare its clock with a second watch set independently and note both journeys. If the two disagree, I would check the instruments against the reference again before adjusting a public clock.',
    },
  },
  'connect-railway-time': {
    title: 'News moves faster than a train',
    sections: [
      {
        title: 'A train that has already left',
        paragraphs: [
          'A timetable can tell a station worker when a train is due. Now imagine a delay at the previous station. A passenger waits on the platform. The printed schedule gives no news of the delay. A message sent along the line could reach the station while the train was still standing elsewhere.',
          'The growth of common railway time made a short report more useful. A clerk could write that a train left at a particular hour and expect a colleague to interpret it in the same way. If the two clocks still used different conventions, the colleague needed to know which time the message recorded.',
          'A railway clock gives the intended reference. A report of a departure gives an event. A historian reconstructing the day needs to know whether the two sources agree about the time used. A station could change its public clock before every local clerk changed the way they wrote a message.',
        ],
        sources: [
          ['railway-time', 2],
          ['railway-time', 3],
        ],
      },
      {
        title: 'A wire to a railway depot',
        paragraphs: [
          'In May 1844 the public demonstration of the telegraph between Washington and Baltimore linked a chamber in the Capitol with a railway depot. Samuel Morse sent the message. Alfred Vail received it and returned it. The journey of the message gave observers a concrete way to compare communication by wire with the time needed to travel.',
          'The Library of Congress account also identifies people whose work took much longer. Ditch diggers, pipe layers and wire manufacturers helped create the line. A demonstration that lasted a short time depended on nearly a year of preparation.',
          'Now imagine a reporter writing about that day. A headline about speed could be accurate. It would leave out the people who made the connection possible and the task of keeping it in working order. An account of a later failure might give a better view of those responsibilities.',
          'Imagine a signal that arrives at the right station with the wrong time. The operator on duty might have copied the numbers correctly from a clock set to the wrong standard. A repair crew could inspect every connection and find the line in good working order. The next investigation would need the original message and the clock used by its sender.',
        ],
        sources: [
          ['telegraph', 1],
          ['telegraph', 3],
        ],
      },
    ],
    exercise: {
      title: 'Time to warn the next station',
      rows: [
        [
          'Schedule',
          'A practice train should leave at 10:00 and arrive at 10:30, using railway time throughout.',
        ],
        [
          'Actual departure',
          'A clerk reports that it left at 10:12. Assume the journey still takes thirty minutes.',
        ],
        ['Message', 'A wire report arrives at the destination at 10:14.'],
      ],
      choices: [
        ['Sixteen minutes.', 'That is the time until the original arrival on the schedule.'],
        ['Twenty-eight minutes.', 'The train should arrive at 10:42 and the report arrives at 10:14.'],
        [
          'Forty-two minutes.',
          'That is the interval from the original departure to the revised arrival.',
        ],
      ],
      question: 'How much warning does the receiving station have before the revised arrival?',
      answer: 1,
      task: 'Make a timeline for the schedule, train and message. Now assume the departure was written in local time five minutes behind railway time. Calculate the new expected arrival and explain how you would avoid the ambiguity in the next report.',
      example:
        'Under the first reading the message reaches the station two minutes after departure and twenty-eight minutes before arrival. With the local clock five minutes behind, the reported 10:12 means 10:17 railway time. The train would arrive at 10:47. The message would then appear to have arrived three minutes before departure. I would check both clocks and ask whether the report described a planned or an actual departure. I would include the convention and the time of sending in the next report.',
    },
  },
  'field-frontier': {
    title: 'Who could say a place was empty?',
    sections: [
      {
        title: 'A judgement made from the coast',
        paragraphs: [
          'In 1770 James Cook encountered Aboriginal people along the eastern coast of Australia. The City of Sydney’s Barani history describes a striking conclusion he drew about the interior. He saw few people from the coast, recognised no familiar crops and made assumptions about the rivers. From those observations he inferred that the interior was empty.',
          'Consider what a person on a ship can see. A place where people gather food at one time of year may look quiet at another. Knowledge of a water source may pass between generations without leaving a building visible from the sea. A visitor who looks only for cultivated fields will miss much of the work of living on Country.',
          'When the First Fleet arrived in 1788, the settlers brought animals, tools and plans for a colony. The people already living around Sydney Harbour had their own laws governing social relations and the use of resources. A claim to ownership in the name of the British Crown created a conflict over who could make decisions about land.',
        ],
        sources: [['frontier', 1]],
      },
      {
        title: 'A picture of resistance and a protest about memory',
        paragraphs: [
          'The National Museum of Australia shows an engraving made by Samuel John Neele from an image by James Grant. It identifies the figure provisionally as Pemulwuy. The picture is thought to be the only known depiction of him. A reader who copies it as a certain portrait loses the uncertainty in the museum’s account.',
          'The identification matters because Pemulwuy’s resistance took place on Bidjigal lands. An image that gives a face to the story of resistance can draw people into the history. It can also leave them with questions about who chose the pose, what the artist knew and when the engraving appeared.',
          'In December 1994 a replica of Cook’s ship reached Sydney. A photograph in the Barani account shows Aboriginal protesters with a banner challenging the story told by the celebration. The protest is evidence of a disagreement about the meaning of the earlier voyage. A history of the coast can include the people who refused to let a visitor’s description stand for their own.',
        ],
        sources: [
          ['frontier', 2],
          ['frontier', 1],
        ],
      },
    ],
    exercise: {
      title: 'Three observations from different dates',
      rows: [
        [
          'Voyage',
          'Cook drew conclusions about the interior from observations along the coast in 1770.',
        ],
        ['Engraving', 'The museum identifies the figure as probably Pemulwuy.'],
        [
          'Protest',
          'A 1994 photograph records Aboriginal opposition to a celebration of Cook’s voyage.',
        ],
      ],
      choices: [
        [
          'The voyage establishes that the interior was empty.',
          'A limited view of the coast cannot establish the population of the interior.',
        ],
        [
          'The engraving has a tentative identification and the photograph records a challenge to a public memory.',
          'These claims follow the museum’s attribution and the date of the protest.',
        ],
        [
          'The protest photograph shows people who met Cook in 1770.',
          'The photograph documents a much later event.',
        ],
      ],
      question: 'Which label preserves the role of each source?',
      answer: 1,
      task: 'Write two captions for a display about the coast. Attribute the claim about an empty interior to its maker. Then use the later protest to explain why the choice of words matters. Give one source from the local community that could change the map.',
      example:
        'My first caption says that Cook inferred an empty interior from a limited view of the coast. I would show the route of the voyage so readers could see the reach of that observation. My second caption describes the 1994 protest against a story of discovery. It gives people living in Sydney a place in the history of how the voyage was remembered. I would seek a community account of seasonal access to food and water, with permission to include the places described on the map.',
    },
  },
  'connect-frontier': {
    title: 'A line across a place people already used',
    sections: [
      {
        title: 'The new boundary of a farm',
        paragraphs: [
          'A settler near Sydney could describe the establishment of a farm as the beginning of a new use for the land. A Bidjigal family could describe the same event as a change in its ability to move through Country. A fence could obstruct a journey to water and alter access to a place where people had gathered food.',
          'The National Museum of Australia locates Pemulwuy’s Country in the area south of the Cooks River and along the Georges River. That description offers a way to study the location of the farms attacked during resistance. It also warns a reader against drawing an exact surveyed border around relationships to land described in another language and another system of law.',
          'A colonial report could record maize taken or a hut burned. The date can be useful. The choice of what counts as a loss gives us a reason to seek another account of the same place.',
          'Consider a visitor who draws a line around a farm and labels the land beyond it as unused. A second map could mark paths to water, places to gather food and routes between families. The new map would show why an apparently small addition to the farm could affect people well beyond its boundary.',
        ],
        sources: [
          ['frontier', 1],
          ['frontier', 2],
        ],
      },
      {
        title: 'The land on either side of the track',
        paragraphs: [
          'In North America the transcontinental railroad crossed the homelands of at least fifteen Native Nations, according to the National Park Service. In some places work began before formal agreements were in place. A map of a new transport corridor could show towns brought closer together while leaving these earlier relationships outside its frame.',
          'Rail service encouraged settlement and development. Access to water, wildlife and hunting grounds became more restricted. The effects could extend far beyond the strip of land occupied by the rails. A community that needed to reach a river at a particular time of year could be affected by settlement on either bank.',
          'A useful map would show the route that existed before the work as well as the line built afterwards. In both places the consequences for a person travelling across the new line could differ from the consequences for someone moving along it.',
        ],
        sources: [
          ['rail-workers', 3],
          ['rail-workers', 1],
        ],
      },
    ],
    exercise: {
      title: 'Two measures of access',
      rows: [
        ['Before', 'A practice map shows a path of 3 km from a settlement to a water source.'],
        ['After', 'A new boundary closes the path. A detour to the same source takes 8 km.'],
        ['Transport', 'A railway along the boundary reduces a merchant’s journey from 30 km to 20 km.'],
      ],
      choices: [
        [
          'The merchant’s route is shorter and the walk to water is longer.',
          'The two journeys serve different people and different purposes.',
        ],
        [
          'Everyone gains ten kilometres of travel.',
          'Only the merchant’s route shortens by ten kilometres.',
        ],
        [
          'The water source has disappeared.',
          'The model describes a change in access to the same source.',
        ],
      ],
      question: 'Which statement describes both changes?',
      answer: 0,
      task: 'Mark both journeys on a map. Calculate the added distance for a round trip to water. Give a question for a community member and another for a surveyor. Explain what evidence would justify extending the boundary across the page.',
      example:
        'The outward walk grows by five kilometres, so the round trip grows by ten. The merchant saves ten kilometres on one journey. I would ask a community member how often people travelled to the water and whether the detour was usable in every season. I would ask the surveyor which parts of the line had gates or crossings. A grant or rail plan could show the intended boundary. To draw it as a barrier to movement I would seek evidence of where access was actually restricted.',
    },
  },
  'field-loom': {
    title: 'A mistake that repeats in the cloth',
    sections: [
      {
        title: 'From a design to a chain',
        paragraphs: [
          'A designer draws a leaf on squared paper. The curve that looked smooth on a first sketch now has to fit a series of small steps. Where the edge passes through a square, the designer must choose which side of the boundary to favour. A weaver can change the appearance of that edge by using finer threads or a larger pattern.',
          'In the example described by the Science and Industry Museum, an empty square becomes a hole in a card. A filled square stays solid. This convention gives the card cutter a way to check each row against the drawing. A second worker who assumes the opposite convention could follow the drawing carefully and produce a different set of cards.',
          'Now consider the order of the rows. A chain has to pass through the mechanism in the intended direction. A card in the wrong place can create a sudden break in a leaf. A misplaced hole can create a single point of another colour. Both mistakes can appear again with each repeat.',
        ],
        sources: [
          ['loom', 1],
          ['loom', 2],
        ],
      },
      {
        title: 'The person who knows where to look',
        paragraphs: [
          'Suppose a weaver sees a line running along the entire length of a ribbon. A single fault in a card is a poor explanation. A broken thread or a problem with the mechanism controlling it could affect every row. The person who sees the finished cloth has a way to narrow the search before inspecting the loom.',
          'A repeated fault at one position in each pattern suggests a different investigation. The worker can follow the cloth back to a particular row of the drawing and then find the matching card. A careful inspection might reveal a hole that should have remained solid. It might also reveal a design that faithfully reproduces an earlier mistake.',
          'The ability to read a fault is a kind of expertise. Machinery gave a workshop a way to repeat an intricate design quickly. A person who understood the relationship between the card and the fabric could save many yards of cloth by recognising a problem early.',
        ],
        sources: [['loom', 1]],
      },
    ],
    exercise: {
      title: 'Three lengths of ribbon',
      rows: [
        ['Length A', 'In a model loom a missing point appears at row three of every four-row repeat.'],
        ['Length B', 'A stripe runs down the fourth thread in every row.'],
        ['Length C', 'Two complete rows appear in the opposite order in each repeat.'],
      ],
      choices: [
        ['Replace the fourth thread.', 'A fault in one thread would affect a column of the design.'],
        [
          'Compare the sequence of the two cards with the original drawing.',
          'Exchanging cards can reverse adjacent rows throughout the cloth.',
        ],
        [
          'Punch another hole in row three without checking the card.',
          'That would change a single selection without addressing the order of the rows.',
        ],
      ],
      question: 'Which check should come first for length C?',
      answer: 1,
      task: 'Draw a four-row sample with a marked fault for each length. Give the weaver an inspection order for A and B. Explain how checking a single repeat before starting the full order could save both material and time.',
      example:
        'For A I would mark the same square in row three of each repeat and inspect the corresponding hole. I would compare the card with the paper design before changing it. For B I would follow the fourth thread back to its hook and check for a break or a mechanism that stayed in one position. For C I would compare two consecutive cards and their ties. A trial repeat gives the weaver a chance to catch all three faults before the loom reproduces them across a long order.',
    },
  },
  'connect-loom': {
    title: 'A card for an operation',
    sections: [
      {
        title: 'What the card selects',
        paragraphs: [
          'A Jacquard card gives the loom a set of choices about threads. The weaver makes a pass with the crossing thread and the mechanism advances to the next selection. An ordered set of cards can make a leaf or flower appear again and again along a ribbon.',
          'Imagine a designer who wants to change the length of the ribbon. The workshop could use the same pattern for more repeats. A change to the flower itself would require a different selection of threads. The number of times the pattern runs and the instructions inside one repeat answer different questions.',
          'A card chain also carries an assumption about the loom. The same holes can produce different cloth if a worker changes the colours of the threads. The record of the pattern and the arrangement of the machine work together.',
        ],
        sources: [
          ['loom', 1],
          ['loom', 2],
        ],
      },
      {
        title: 'What the engine must remember',
        paragraphs: [
          'Charles Babbage drew on the example of punched cards for his Analytical Engine. The engine would need to know which operation to perform. It would also need to know where to find the numbers involved and where to put the answer.',
          'Suppose a card directs the mill to multiply two values. The instruction by itself leaves several questions open. Which stored values should enter the mill? Should the result replace one of them? How could the next operation obtain the answer?',
          'Ada Lovelace’s notes give a reader a way to follow such decisions. A sequence of operations can change a value in the store and then use that new value in the next step. A familiar pattern of cards can produce a different result because the numbers have changed.',
          'The comparison with weaving becomes especially interesting when the next step depends on the result. A weaver can choose when to stop repeating a design. A calculating engine could use a test to determine whether to perform another group of operations.',
          'Consider an instruction that repeats until a value reaches ten. Starting at two and doubling gives four, eight and sixteen. Starting at three gives six and twelve. A single card sequence that stops after two doublings would finish too soon for the first example. A check on the value gives the engine a way to adapt the number of repetitions.',
        ],
        sources: [
          ['lovelace', 1],
          ['lovelace', 2],
        ],
      },
    ],
    exercise: {
      title: 'The same instruction twice',
      rows: [
        ['Store', 'A model engine begins with A holding 3 and B holding 2.'],
        ['Instruction', 'Multiply A by B and put the result back into A. Leave B unchanged.'],
        ['Repeat', 'Perform the instruction a second time.'],
      ],
      choices: [
        [
          'A holds 12 and B holds 2.',
          'The first operation gives six. The second multiplies six by two.',
        ],
        ['A holds 6 and B holds 2.', 'This would repeat the calculation with the original input.'],
        ['A holds 12 and B holds 6.', 'The instruction preserves B.'],
      ],
      question: 'Which values are in the store after the second operation?',
      answer: 0,
      task: 'Trace the values after each operation. Now change the instruction so that the product goes into C and both inputs survive. Write a sentence for a loom operator explaining what a repeated card can preserve and what can change.',
      example:
        'I start with A at three and B at two. After one pass A is six and after two it is twelve. B stays at two. With a separate destination C, the inputs stay at three and two. Both passes write six to C. A repeated card can preserve a choice of threads or an instruction to multiply. The result depends on the material in the loom or the current values in the store. To reproduce the work I would record the starting arrangement alongside the cards.',
    },
  },
  'field-lovelace': {
    title: 'Why keep three copies of a number?',
    sections: [
      {
        title: 'A reader lays out the store',
        paragraphs: [
          'Open Note G in Ada Lovelace’s translation of Menabrea. The diagram of the calculation is crowded with symbols. Start with one operation and ask where the result goes. The first operation multiplies two by the number called n. The result goes into three different columns of the store.',
          'The three receiving locations are labelled V₄, V₅ and V₆. The machine would need the same starting quantity for different uses later in the calculation. Writing it to several places lets one operation change a copy while another remains available.',
          'Try following the design with three slips of paper. Set n to four and write eight on each slip. Put the slips in the order of the three columns. Now change one of them. The other two still carry the earlier value. A reader can follow this part of the machine’s intended behaviour without knowing how to calculate the entire sequence of Bernoulli numbers.',
        ],
        sources: [
          ['lovelace', 2],
          ['lovelace', 1],
        ],
      },
      {
        title: 'A name can survive a change in value',
        paragraphs: [
          'The discussion of working variables gives each column a job in the calculation. A column can hold different values at different moments and keep the same role. Lovelace uses indices to distinguish successive values. A modern reader can do the same with a table that has a row for each operation.',
          'A useful example is V₆. In the discussion of the diagram it has a particular role in preparing numerators. A numerator is the upper number in a fraction. As the calculation advances, the numerator needed for the next fraction can change. A reader who follows V₆ down the page can see a sequence of values and a single recurring purpose.',
          'This way of writing makes an error visible. Suppose a later step needs the original eight and the reader supplies a newer value. A diagram that shows only the final contents of the store would conceal the moment the wrong value entered the calculation. The history of the column can reveal it.',
          'The notes are unusually useful evidence because they let us test the plan in detail. They emerged from close work between Lovelace and Babbage. The printed sequence gives us something specific to study even when historians disagree about the extent of each person’s contribution.',
        ],
        sources: [
          ['lovelace', 2],
          ['lovelace', 3],
        ],
      },
    ],
    exercise: {
      title: 'A trace inspired by Note G',
      rows: [
        ['Operation 1', 'Let n equal 4. Put twice n into each of V₄, V₅ and V₆.'],
        ['Teaching step', 'Subtract one from V₄ and leave the other two columns unchanged.'],
        ['Final check', 'Add the current contents of V₄ and V₅.'],
      ],
      choices: [
        [
          'Fourteen, because the subtraction changes both inputs.',
          'The teaching step changes one copy. The other remains eight.',
        ],
        [
          'Fifteen, because the two inputs are seven and eight.',
          'The three initial values are eight. Only V₄ falls to seven.',
        ],
        ['Sixteen, because each copy retains its first value.', 'That would omit the subtraction.'],
      ],
      question: 'What should the final check produce?',
      answer: 1,
      task: 'Make a trace with a row for each step and a column for each location. Now let n equal five. Give both results. Mark where the published first operation ends and where the teaching exercise begins.',
      example:
        'The first row is 8, 8, 8. The next is 7, 8, 8. Adding the first two gives fifteen. With n equal to five the first row becomes 10, 10, 10 and the second 9, 10, 10. The check gives nineteen. The first operation follows the description in Note G. The subtraction and addition in this exercise are a separate test of how copies behave. I would label those two rows as teaching steps so a reader could distinguish them from the original sequence.',
    },
  },
  'connect-lovelace': {
    title: 'A plan, a machine and a run',
    sections: [
      {
        title: 'How do we know what an engine would do?',
        paragraphs: [
          'A paper trace of the Analytical Engine can be checked with arithmetic. Give the numbers a starting value, follow each instruction and compare the result with an independent calculation. If the totals disagree, a reader can go back to the last step where both methods agreed.',
          'A successful trace gives us evidence about the plan. It tells us little about the time a full engine would take to carry it out. Mechanical parts would need to move, settle and pass values from one place to another. A device could also fail at a point that looked straightforward on the diagram.',
          'Babbage’s design and Lovelace’s notes let us study what the engine was intended to do. A record of an actual run would give us a different kind of evidence. It could describe a fault, a delay or the work people did to prepare the machine.',
        ],
        sources: [
          ['lovelace', 2],
          ['lovelace', 1],
        ],
      },
      {
        title: 'Two ways of preparing a program',
        paragraphs: [
          'In the 1940s, the ENIAC programmers used diagrams to work out how to set switches and connect parts of the machine. A change to the calculation could require a change in the physical arrangement. A record of the configuration would help another person reproduce their work.',
          'A photograph taken while the team worked could preserve the position of one set of switches. It might leave the other end of a cable outside the frame. A diagram could show the connection clearly and still describe the intended arrangement before someone corrected a fault. Comparing the two gives a researcher a reason to ask when each was made.',
          'On 21 June 1948 the Manchester Baby executed a program stored in electronic memory. The Computer History Museum reports seventeen instructions and a run of fifty-two minutes. A person studying that demonstration can ask how the memory held the instructions and how the machine selected the next one.',
          'Some parts of the Baby later went into a larger machine. A working replica was built for the fiftieth anniversary. A test on that replica can help someone understand the design. Its result belongs to a later experiment with its own equipment and conditions.',
          'A historian of computation needs each of these records. The paper trace makes a proposed operation visible. A configuration shows how people directed a machine. A timed run supplies evidence about a particular occasion.',
        ],
        sources: [
          ['programming', 1],
          ['programming', 3],
        ],
      },
    ],
    exercise: {
      title: 'Distinguish design from performance',
      rows: [
        ['Plan', 'A diagram describes a sequence of operations for the Analytical Engine.'],
        [
          'Run',
          'A report gives seventeen instructions in memory and a run of fifty-two minutes in Manchester in 1948.',
        ],
        ['Replica', 'A later team demonstrates a reconstruction in 1998.'],
      ],
      choices: [
        [
          'The diagram of the Analytical Engine.',
          'A proposed sequence of operations supplies no measured duration for the Manchester machine.',
        ],
        [
          'The report of the Manchester demonstration.',
          'It gives the time of the run and the size of the stored program.',
        ],
        [
          'The later replica alone.',
          'A reconstruction tests a later instance of the design. Its timing could differ.',
        ],
      ],
      question: 'Which record supports a claim about the duration of the 1948 run?',
      answer: 1,
      task: 'Write a description of each record for a museum label. Explain why dividing fifty-two minutes by seventeen gives a poor estimate of the time needed for one instruction. Name two facts you would seek in a record of a run.',
      example:
        'The first item is a plan that a reader can trace on paper. The second describes a stored program running on a particular machine in 1948. The third is a working reconstruction from 1998. A stored instruction could execute many times, so dividing the duration by the number of instructions in memory gives a misleading result. I would seek the number of operations actually performed and the start and end points used for the timing. I would also ask whether the record includes preparation and any time spent recovering from a fault.',
    },
  },
  'field-rail-workers': {
    title: 'The life of a watch after the railroad',
    sections: [
      {
        title: 'A date engraved in gold',
        paragraphs: [
          'On 20 November 1875 an official of the Southern Pacific Railroad presented a gold watch to a worker known as Mock Chuck. The watch had been made in Switzerland. Its inscription gives a precise date for an act of recognition. Six years had already passed since the ceremony joining the lines at Promontory Summit.',
          'A family history gives the object another meaning. Vicki Tong Young, Mock Chuck’s great-granddaughter, remembered stories about how he wore the watch with a gold chain and an ornament shaped like a peanut. The detail brings the object out of a presentation ceremony and into the life of a person walking through town.',
          'The two kinds of evidence support different claims. The inscription can help a researcher search for a name and a date. The story tells us something about the pride the family associated with the object. The official’s name and the watchmaker’s location would have little to say about that pride.',
        ],
        sources: [
          ['rail-workers', 2],
          ['rail-workers', 1],
        ],
      },
      {
        title: 'A company name that changes',
        paragraphs: [
          'The names of railway companies matter to anyone searching for a worker. The Central Pacific built much of the western line. A gift from the Southern Pacific in 1875 belongs to a later stage of the story. The companies also went through changes in organisation. In 1885 the Central Pacific was leased to the Southern Pacific.',
          'A clerk working in a later office might have inherited the records of an earlier company. A catalogue arranged by the later name could contain documents made decades before. Searching only for the name printed on the watch could miss the payroll that gives evidence of construction work.',
          'The family’s investigation brings together the watch, names on a payroll and accounts passed down over generations. A historian can use the connections to follow a worker across different kinds of employment. Each time a name changes, the other details become more important. A foreman, a date or the kind of work can help establish whether two entries concern the same person.',
        ],
        sources: [
          ['rail-workers', 1],
          ['rail-workers', 2],
        ],
      },
    ],
    exercise: {
      title: 'A search across two companies',
      rows: [
        ['Payroll', 'A July 1866 Central Pacific record associates Mock Chuck with a foreman.'],
        ['Ceremony', 'The lines meet at Promontory Summit in May 1869.'],
        ['Watch', 'The Southern Pacific presentation is dated November 1875.'],
      ],
      choices: [
        [
          'The payroll.',
          'It belongs to the period before the lines met and documents employment at that time.',
        ],
        [
          'The watch, because its date is more precise.',
          'Precision about a later gift does not make it contemporary with construction.',
        ],
        [
          'The ceremony, because every worker appears in the photograph.',
          'The ceremony marks an event. A photograph includes only the people within the frame.',
        ],
      ],
      question: 'Which record is closest in time to the construction work?',
      answer: 0,
      task: 'Make a timeline that separates employment, completion and recognition. Write a label that uses the watch and the family account together. Include a search term for a second spelling of the name and one independent detail that would help verify a match.',
      example:
        'A Central Pacific payroll places Mock Chuck at work in 1866. The two lines met in 1869. In 1875 a Southern Pacific official gave him this watch. A family recollection describes the chain and ornament with which he wore it. I would also search for Ah Chuck and look for the foreman Abe Callaway beside the name. A match in a similar job and place would strengthen the identification. I would keep the inscription and the evidence of the earlier work distinct in the catalogue.',
    },
  },
  'connect-rail-workers': {
    title: 'A family supplies a second caption',
    sections: [
      {
        title: 'Reading a photograph alongside an object',
        paragraphs: [
          'A picture of people gathered at Promontory Summit gives a reader a way to study the ceremony. Who stands near the centre? Who has a clear view of the track? What can the viewer see of the two locomotives? A photograph can preserve the arrangement of a gathering even when the names of the people in it remain uncertain.',
          'Now place the watch given to Mock Chuck beside the photograph. It draws attention to a worker whose history can be investigated through other records. A caption should explain why the two objects belong together. Otherwise a visitor might think the watch was presented at the ceremony or that its owner appears in the picture.',
          'Connie Young Yu’s work with descendants helps explain how a family could preserve a connection with the railroad. An object remembered across generations can give a researcher an invitation to look in the payroll. A list of people visible in a photograph would be a poor starting point for the same search.',
        ],
        sources: [
          ['rail-workers', 2],
          ['rail-workers', 1],
        ],
      },
      {
        title: 'A portrait known by a title',
        paragraphs: [
          'The photograph made by Dorothea Lange at Nipomo in 1936 became widely known as Migrant Mother. That title directs the viewer towards one relationship and one experience. Florence Owens Thompson had a name, a history of work and a role in the organisation of farm labour.',
          'A daughter’s recollection in the Library of Congress guide gives a second way to read the portrait. A reader can compare the moment that Lange chose with a family’s understanding of the woman in the picture. The later account changes what we ask of the image.',
          'Try writing down the names of everyone you can identify in the portrait before reading the guide. Now try again with the guide open. Even an accurate name can leave plenty of work for a historian. An account of work in the fields could name an employer, a place and a dispute that never appeared in the original caption.',
          'An exhibition can put those voices beside one another without claiming that they describe the same event. The railroad photograph concerns a public ceremony. The Nipomo portrait concerns a family gathered in a camp. In each case a relative can help the reader see a longer history than the frame allows.',
        ],
        sources: [
          ['photograph', 1],
          ['photograph', 3],
        ],
      },
    ],
    exercise: {
      title: 'What can a family record add?',
      rows: [
        ['Railroad', 'A ceremony photograph belongs to 1869. The watch bears a date in 1875.'],
        ['Family', 'A descendant connected the watch with a search for earlier employment records.'],
        [
          'Portrait',
          'The Library guide identifies Thompson and describes her work beyond the photographed encounter.',
        ],
      ],
      choices: [
        [
          'The watch proves that its owner stood at the centre of the ceremony.',
          'The presentation occurred later. The object gives no position in the photograph.',
        ],
        [
          'Later family accounts help recover histories of work outside both frames.',
          'The accounts expand the evidence without identifying a particular person in the ceremony.',
        ],
        [
          'The portraits give a complete account of each person’s working life.',
          'Each exposure records a selected moment.',
        ],
      ],
      question: 'Which exhibition label uses the records responsibly?',
      answer: 1,
      task: 'Write two paired captions, one for the railroad and the other for Nipomo. Give each a date and a detail supplied by a later record. Explain why you would ask a family member about the wording of the second caption.',
      example:
        'My railroad caption dates the ceremony to 1869 and explains that a watch presented in 1875 helped a descendant investigate Mock Chuck’s earlier work. My Nipomo caption dates the portrait to 1936 and names Florence Owens Thompson. I add that the Library’s account describes her role in organising farm labour. I would ask a family member which events they would include in a fuller account. A detail that mattered to a photographer could have a different place in the history the family wanted to tell.',
    },
  },
  'build-industry': {
    title: 'A polishing shop runs for a day',
    sections: [
      {
        title: 'From the shaft to the finished piece',
        paragraphs: [
          'At Matthew Boulton’s Soho works, a rotative steam engine built in 1788 drove forty-three machines used for polishing metal. One engine could put a large part of the workshop in motion. A person examining the engine today can see why a change in its operation might matter to many workers.',
          'For your project, draw a path from the fuel to the finished piece. Coal heats water. Steam drives the engine. Turning motion reaches the polishing machines. A worker presents a piece to a tool, checks the finish and decides whether another pass is needed. A tray of polished pieces is the result of several operations.',
          'An illustration of the engine can show how the shaft turned. It gives little help in deciding how many pieces a worker could polish safely in an hour. Try drawing the station itself. Where would the worker put an unfinished piece? Where would the finished one go? A route that forces the worker to walk across the room for each piece has a cost even while the shaft turns.',
          'The diagram also needs a route for the pieces that come back. A scratch could require another pass. A more serious fault might send the part to another workshop. If a manager counts every pass as a completed piece, extra work on a bad batch could look like an improvement in output.',
        ],
        sources: [
          ['steam', 4],
          ['steam', 1],
        ],
      },
      {
        title: 'What counts as a productive hour?',
        paragraphs: [
          'A worker can spend an hour preparing tools while the engine stands still. Another can wait for material while the engine runs. A third can use the whole hour polishing. A single report of machine time would give all three workers the same number.',
          'A later inspector’s report from a textile mill gives a way to ask a question about the polishing shop. What would workers say about the time they spent at the workplace? A report of long hours in one industry cannot establish the schedule of another. It can help us design a better investigation.',
          'Choose a measure for your first comparison. Finished pieces per scheduled hour gives a manager a way to estimate what a shift can supply. Pieces accepted by a customer per hour of machine operation gives a different view. State which one you use before recommending a change.',
        ],
        sources: [
          ['steam', 4],
          ['cotton', 2],
        ],
      },
    ],
    exercise: {
      title: 'Count the finished pieces',
      rows: [
        ['Shift', 'In a practice shop ten stations run for six of the eight scheduled hours.'],
        [
          'Production',
          'Each station makes two passes per running hour. Twenty passes repeat work on pieces already counted once.',
        ],
        ['Inspection', 'Every distinct piece eventually passes the check.'],
      ],
      choices: [
        ['120 pieces.', 'That is the number of passes, including repeat work.'],
        [
          '160 pieces.',
          'That assumes all eight hours were available for polishing and every pass produced a new piece.',
        ],
        [
          '100 pieces.',
          'The stations make 120 passes. Removing twenty repeats leaves one hundred distinct pieces.',
        ],
      ],
      question: 'How many finished pieces does the shift supply?',
      answer: 2,
      task: 'Sketch your process and mark the point where a piece returns for another pass. Calculate accepted pieces per scheduled hour and per running hour. Now reduce repeat work to ten passes and explain what would change for a worker checking quality.',
      example:
        'I draw an arrow from inspection back to polishing for pieces that need another pass. The shift gives 100 ÷ 8 = 12.5 accepted pieces per scheduled hour and about 16.7 per running hour. With ten repeat passes, output rises to 110 pieces if the total number of passes stays at 120. The inspector now sees more distinct pieces in the same time. I would ask whether the change came from a better first pass or from pressure to accept an imperfect finish.',
    },
  },
  'revise-industry': {
    title: 'The repair that moves into lunch',
    sections: [
      {
        title: 'Ask who gained the hour',
        paragraphs: [
          'A manager proposes a repair that will keep a polishing engine running for an extra hour. A worker asks when the repair will take place. A third person wants to know who will cover the other stations during the work. Their questions belong in the same decision.',
          'At the Soho works a common engine drove forty-three machines. An hour without power could affect every station. An hour of additional power could help all of them, provided workers, materials and tools were ready. The number of machines gives us an upper bound on the number of stations that could benefit.',
          'Imagine a worker who finishes an earlier task during a stoppage. The repair now leaves less time for that task. A calculation of extra production can be correct and still overstate the benefit of the change. The work that used to fit into the idle period has to go somewhere.',
          'Make a list of jobs that still need doing when the shaft turns. Someone has to fetch material, clean a tool and inspect finished work. Moving these jobs into the working hour could reduce the expected gain. Moving them beyond the end of the shift could make the workers’ day longer. Both possibilities deserve a place in your report.',
        ],
        sources: [['steam', 4]],
      },
      {
        title: 'An inspector’s method',
        paragraphs: [
          'In the textile factory report, an inspector asked boys about the hours they had worked before examining the time book. Borrow that order of investigation for your revised project. Ask workers to describe a particular shift. Then compare the account with what the manager entered in the book.',
          'A meal break is a useful test. A schedule could name an hour for lunch. A person asked to clean a machine, carry materials or remain at a station could experience that hour differently. The problem is to record what actually happened and who had the power to decide it.',
          'A useful recommendation can put a condition on the change. The manager might agree to a trial if quality holds. Workers might agree if the repair happens during paid time and a break remains available. Name the observation that would bring the trial to an end.',
        ],
        sources: [
          ['cotton', 2],
          ['cotton', 4],
        ],
      },
    ],
    exercise: {
      title: 'Two versions of the same gain',
      rows: [
        [
          'Trial A',
          'A fictional shop adds one running hour at ten stations. Each station finishes two pieces per hour.',
        ],
        ['Trial B', 'The same output gain comes from using the workers’ one-hour meal break.'],
        ['Maintenance', 'In trial A, two people spend an extra half-hour each preparing the repair.'],
      ],
      choices: [
        [
          'Both trials add twenty pieces, with different costs in labour and rest.',
          'The output is equal. The time taken from workers differs.',
        ],
        [
          'Trial B is free because it needs no additional preparation.',
          'The lost break is a cost to each worker.',
        ],
        [
          'Trial A adds only two pieces because two people prepared the repair.',
          'All ten stations benefit from the extra running time.',
        ],
      ],
      question: 'Which statement should the report include?',
      answer: 0,
      task: 'Write a recommendation from the manager and a response from a worker. Calculate the extra labour in A and the total hours of rest lost in B if one person works at each station. Vary the gain in running time by a quarter and state a condition for keeping the repair.',
      example:
        'Trial A needs one additional person-hour of preparation. Trial B takes ten person-hours of rest from the crew. With a gain between three quarters and one and a quarter hours, the shop could produce fifteen to twenty-five extra pieces. As manager I would fund a trial because even the lower estimate adds output. As a worker I would ask for paid preparation time and an uninterrupted meal break. I would check the time book against workers’ accounts and keep the repair only if the gain survives without reducing rest or quality.',
    },
  },
}
