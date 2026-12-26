import type { Study } from './types.ts'

export const studies: Study[] = [
  {
    id: 'telegraph',
    title: 'The meaning of a pause',
    date: '1844 – 1900',
    year: 1844,
    place: 'Washington, DC',
    coords: [-77.04, 38.89],
    topic: 'Signals',
    lead: 'Tap a series of short beats. Without pauses, how many letters did you just send?',
    story: [
      'In May 1844 Samuel Morse sent a celebrated message on an experimental line between Washington and Baltimore. Electric telegraphy let a message travel independently of a train or ship carrying its paper copy. Operators, line builders, repair crews and messengers still had to carry it between people.',
      'Codes assigned patterns to letters. Spacing mattered because several short elements could form one letter or a sequence of letters. Operators learned rhythm by practice. American Morse and the later international convention differ, so a modern teaching key cannot serve as a verbatim decoding guide to every nineteenth-century tape.',
    ],
    lens: 'In the international timing convention used in the lab, a dash lasts three dot units. A gap within a letter lasts one, between letters three and between words seven. A pause can mark a boundary even when no signal is present.',
    prompt:
      'Send three dots as one letter and then as three single-dot letters. Count the time units from first onset to final release in each version, excluding a final gap.',
    sample:
      'One S takes three dots plus two single-unit gaps, or five units. Three E letters take three dots plus two three-unit gaps, or nine units. The same number of onsets carries different information.',
    question:
      'In international Morse, what distinguishes S from three consecutive E letters at the same speed?',
    options: [
      'The duration of the intervening gaps',
      'The duration of each individual dot',
      'The number of dots transmitted',
    ],
    answer: 0,
    hints: {
      '1': 'Both messages can use the same dot length at the same speed. Listen to the silences.',
      '2': 'Count the pulses in each message. With equal counts, what lets you recognise separate letters?',
    },
    reason: 'Both use three dots. The receiver needs the relative timing to locate letter boundaries.',
    sources: [
      {
        name: 'Library of Congress · Telecommunications history',
        url: 'https://guides.loc.gov/telecommunications-industry/history',
      },
      {
        name: 'Library of Congress · Telegraph message, 1844 (PDF)',
        url: 'https://www.loc.gov/static/classroom-materials/industrial-revolution-in-the-united-states/documents/morse.pdf',
      },
      {
        name: 'OpenStax · The Second Industrial Revolution',
        url: 'https://openstax.org/books/world-history-volume-2/pages/9-1-the-second-industrial-revolution',
      },
    ],
  },
  {
    id: 'total-war',
    title: 'A war reaches the factory floor',
    date: '1914 – 1918',
    year: 1916,
    place: 'Britain',
    coords: [-1.5, 52.4],
    topic: 'War & society',
    lead: 'A shell fired at the front depended on shifts worked hundreds of kilometres away. What happened when governments tried to coordinate an entire economy around war?',
    story: [
      'During the First World War, belligerent states mobilised labour, transport, finance and food on a vast scale. Women entered or expanded their presence in jobs such as munitions production. Many had already worked for wages before the war. Colonial troops and labourers sustained European empires across several theatres.',
      'Recruitment posters might celebrate service while hiding unequal wages, hazards and long hours. Some organisers supported war work and others worked for peace. After the armistice many women lost wartime jobs. A photograph of a changed workplace cannot by itself establish a permanent transformation in rights.',
    ],
    lens: 'A production target can shift costs onto workers and households. Count output together with hours, accidents and unpaid care. Ask which measures officials collected and which would require workers’ testimony.',
    prompt:
      'Compare a recruitment poster with a wage ledger. Identify one question each could answer and one question requiring a third source.',
    sample:
      'The poster shows the kind of worker officials hoped to recruit. A ledger can reveal pay differences among recorded roles. Letters or testimony would help explain how families managed longer shifts.',
    question: 'Why compare employment before, during and after the First World War?',
    options: [
      'To calculate the difference between workers’ wages',
      'To identify each worker’s reasons for taking a job',
      'To distinguish temporary substitution from persistent change',
    ],
    answer: 2,
    hints: {
      '0': 'Headcounts tell us how many people held a job. A pay comparison would need a different field.',
      '1': 'A series can show when participation changed. What evidence would tell you why a particular person joined?',
    },
    reason:
      'The middle observation captures a crisis. The earlier and later observations reveal how unusual and durable the change was.',
    sources: [
      {
        name: 'OpenStax · War on the Homefront',
        url: 'https://openstax.org/books/world-history-volume-2/pages/11-4-war-on-the-homefront',
      },
      {
        name: 'Imperial War Museums · Women, war and peace (PDF)',
        url: 'https://www.iwm.org.uk/sites/default/files/fies/2021-07/timeline_women_war_peace.pdf',
      },
    ],
  },
  {
    id: 'broadcast',
    title: 'One voice, many receivers',
    date: '1920s – 1930s',
    year: 1922,
    place: 'London',
    coords: [-0.14, 51.52],
    topic: 'Mass media',
    lead: 'A family hears a concert in a sitting room while distant neighbours hear the same performance. Who decides what comes after it?',
    story: [
      'During the 1920s radio broadcasting developed in many countries. Britain’s broadcasting company began in 1922 and became a public corporation in 1927. Other countries adopted different mixes of commercial sponsorship, state direction and public funding. Regulation allocated frequencies and shaped who could transmit.',
      'A station could address many listeners at once. Receivers cost money, reception varied and programming might favour certain languages or schedules. People also gathered around shared sets. A licence count and a listener count therefore measured different things. Letters to a station reveal engaged listeners more readily than the silent or excluded.',
    ],
    lens: 'One-to-many distribution can scale rapidly while feedback remains scarce. The design of a return channel affects whose experience reaches the people making decisions.',
    prompt:
      'Two towns each have 100 receivers. In one, two people listen per set. In another, ten share a set. Estimate the audiences and suggest a check.',
    sample:
      'The simple estimates are 200 and 1,000 listeners. Sample households and public listening venues at different times. Check whether the same listeners appear in several counts.',
    question: 'Why might a radio licence count understate the audience?',
    options: [
      'Some licensed receivers might sit unused',
      'A household might license two separate sets',
      'Multiple people could listen to one receiver',
    ],
    answer: 2,
    hints: {
      '0': 'Unused sets would make device counts overstate listening. Which situation puts more listeners than devices in a room?',
      '1': 'Extra sets per household could inflate the count. Think about a family or a crowd listening together.',
    },
    reason:
      'A receiver is a device. Audiences are groups of people whose listening habits need separate evidence.',
    sources: [
      {
        name: 'UNESCO · Milestones in radio (PDF)',
        url: 'https://www.unesco.org/sites/default/files/medias/fichiers/2022/12/WRD-milestones-in-radio-EN.pdf',
      },
      {
        name: 'OpenStax · Recovering from World War I',
        url: 'https://openstax.org/books/world-history-volume-2/pages/12-1-recovering-from-world-war-i',
      },
    ],
  },
  {
    id: 'salt-march',
    title: 'Why march for salt?',
    date: '1930',
    year: 1930,
    place: 'Dandi',
    coords: [72.8, 20.89],
    topic: 'Decolonisation',
    lead: 'A handful of salt was a familiar household necessity. In 1930 it also became a public challenge to British power in India.',
    story: [
      'British colonial rules controlled the production and sale of salt. In March 1930 Mohandas Gandhi and fellow marchers left Sabarmati Ashram for Dandi on the coast. At the start of April, Gandhi broke the salt law there. Acts of civil disobedience spread as people challenged imperial authority in their own communities.',
      'A march unfolds slowly enough for people to gather, organise and report on it. Newspapers and photographs helped make a local act visible at a distance. Attention to a single leader can obscure organisers, women participants and groups with different proposals for independence. Political change took further struggles and negotiations.',
    ],
    lens: 'A public action can be copied when the materials and the rule being challenged are familiar. The cost and danger of repeating it may still differ sharply between participants.',
    prompt:
      'Draw a communication chain from one village on the route to a distant reader. Mark where a report could change and name a source from outside the leadership.',
    sample:
      'A witness talks to a reporter, an editor selects the story and a reader shares it locally. A village account or a participant’s letter can reveal priorities that the headline omitted.',
    question: 'Why was salt an effective focus for civil disobedience?',
    options: [
      'It concerned a luxury imported for a small elite',
      'The authorities had already lifted restrictions on salt',
      'It connected everyday experience to a visible colonial rule',
    ],
    answer: 2,
    hints: {
      '0': 'Think about who used salt in ordinary meals. What made a dispute over this product widely recognisable?',
      '1': 'Which act made the protest a breach of a rule? The challenge depended on a restriction still in force.',
    },
    reason:
      'An ordinary necessity made an abstract claim to authority easier to recognise and challenge.',
    sources: [
      {
        name: 'Gandhi Heritage Portal · The Dandi March',
        url: 'https://gandhiheritageportal.org/dandi-march-details',
      },
      {
        name: 'OpenStax · Resistance, Civil Rights, and Democracy',
        url: 'https://openstax.org/books/world-history-volume-2/pages/12-5-resistance-civil-rights-and-democracy',
      },
    ],
  },
  {
    id: 'deportations',
    title: 'Reading a deportation record',
    date: '1941 – 1945',
    year: 1941,
    place: 'Central Europe',
    coords: [13.4, 52.52],
    topic: 'Genocide & responsibility',
    lead: 'An administrative document may call a journey a resettlement. What happens when a historian compares that wording with a survivor’s testimony?',
    story: [
      'During the Holocaust, Nazi Germany and its allies and collaborators murdered six million Jews. The regime also persecuted and murdered millions of other people. Deportations forced Jewish families from homes and ghettos to other ghettos, sites of mass murder and killing centres. Rail organisations, police and civil administrations carried out decisions made by people.',
      'Files produced by perpetrators can preserve dates and names while concealing violence behind administrative language. Historians read them alongside testimony, letters, photographs and material evidence. A family’s account can restore relationships and choices that a list deliberately stripped away. Gaps in those files cannot be treated as evidence that a person was safe.',
    ],
    lens: 'Systems distribute tasks among many institutions. Describing that division of work should preserve the agency of the people who ordered and carried out persecution. Avoid reducing victims to entries or framing a deportation as an optimisation exercise.',
    prompt:
      'Read the museum account. Draft a two-sentence archive label that identifies the creators of a deportation record, names the coercion and states what the record leaves out.',
    sample:
      'Nazi authorities documented a forced deportation of Jewish residents using bureaucratic categories. The list may preserve names and dates but cannot convey the experiences of the families separated or murdered.',
    question: 'Why read a Nazi deportation record alongside a survivor’s testimony?',
    options: [
      'To use the official language as a neutral account',
      'To expose euphemisms and recover experiences the file excludes',
      'To treat one personal account as typical of every family',
    ],
    answer: 1,
    hints: {
      '0': 'The perpetrators chose the terms in their files. Consider what those terms could conceal from later readers.',
      '2': 'A person’s testimony has its own context. Ask what that account reveals about what the administration chose to record.',
    },
    reason:
      'The sources were created under different conditions and for different purposes. Reading both can expose concealment and restore human context.',
    sources: [
      {
        name: 'USHMM · Deportations',
        url: 'https://encyclopedia.ushmm.org/content/en/timeline-event/holocaust/1939-1941/deportations-of-german-austrian-and-czech-jews',
      },
      {
        name: 'OpenStax · Out of the Ashes',
        url: 'https://openstax.org/books/world-history-volume-2/pages/13-4-out-of-the-ashes',
      },
    ],
  },
  {
    id: 'census',
    title: 'How a census became a card',
    date: '1890',
    year: 1890,
    place: 'United States',
    coords: [-77.02, 38.9],
    topic: 'Data systems',
    lead: 'A clerk transfers a household’s answers to a punched card. At which stage did someone decide what could be counted?',
    story: [
      'The United States used Herman Hollerith’s electrical tabulating system for the 1890 census. Operators punched information into cards. In a reader, holes allowed electrical contacts to close circuits and advance counters. Sorting and retabulating made it easier to produce combinations of categories for a growing population.',
      'Before anyone touched a card, officials had written questions and defined categories, including racial classifications shaped by the politics of their day. Enumerators interpreted replies and clerks transferred them. A fast, consistent counter could reproduce a disputed classification across many tables. Historical categories should be explained in their period context.',
    ],
    lens: 'Validation has several layers. A circuit can count a hole correctly even if the wrong position was punched. A correctly punched response can still be an inadequate description of someone’s circumstances.',
    prompt:
      'A card permits exactly one occupation. A respondent farms seasonally and sews for wages. Propose a revision that keeps both the source response and a usable count.',
    sample:
      'Keep the reported wording and allow linked occupation entries with a season or period. Count distinct people separately from roles. State the rule when publishing a total.',
    question: 'Which census error can persist even if a machine reads every punched hole correctly?',
    options: [
      'A form forces multiple roles into one category',
      'The machine registers a hole in the next column',
      'Two holes are counted as a single mark',
    ],
    answer: 0,
    hints: {
      '1': 'That would be a reading error. Imagine a card read precisely as punched. What might already be missing?',
      '2': 'This changes a count during reading. Which decision shaped the information before a card even reached the machine?',
    },
    reason: 'Mechanical accuracy cannot repair information lost in the design of the form.',
    sources: [
      {
        name: 'Computer History Museum · Punched cards',
        url: 'https://www.computerhistory.org/revolution/punched-cards/2/2',
      },
      {
        name: 'OpenStax · Inventions, Innovations, and Mechanization',
        url: 'https://openstax.org/books/world-history-volume-2/pages/10-1-inventions-innovations-and-mechanization',
      },
    ],
  },
  {
    id: 'voting',
    title: 'A right on paper',
    date: '1920',
    year: 1920,
    place: 'Nashville',
    coords: [-86.78, 36.16],
    topic: 'Civil rights',
    lead: 'A constitutional amendment changes the rule for voting. Which records could show whether the polling place changed too?',
    story: [
      'The Nineteenth Amendment to the United States Constitution was ratified in 1920 after decades of organising. It prohibited denying or abridging voting rights on account of sex. Women in some states had already gained voting rights. The national change did not make access equal across the country.',
      'Black women in the South continued to confront discriminatory registration practices, intimidation and other barriers. Citizenship restrictions also excluded many people. The movement itself contained conflicts over race and strategy. Studying only the final vote in a legislature can conceal both the organising that preceded it and the work that followed.',
    ],
    lens: 'A formal eligibility rule differs from successful registration and actual participation. Track each transition with a population denominator. A high rate among people who reached the last step can coexist with severe exclusion earlier.',
    prompt:
      'Of 1,000 eligible people, 600 register and 480 vote. Calculate turnout among registered and eligible people. What would help explain the gap?',
    sample:
      'The rates are 80% and 48%. Registration records, local rules, testimony and reports of attempted enrolment could clarify why 400 people never entered the registered group.',
    question: 'Which source best tests access to voting after the US Nineteenth Amendment was ratified?',
    options: [
      'Accounts of attempted registration alongside local records',
      'The final wording of the constitutional amendment',
      'The list of states voting for ratification',
    ],
    answer: 0,
    hints: {
      '1': 'A text identifies a formal right. Which source records the experience of trying to use it?',
      '2': 'A ratification map records political support. Where would you look for a barrier at a registration office?',
    },
    reason:
      'Law establishes a formal standard. Local records and testimony can show what happened when people tried to exercise it.',
    sources: [
      {
        name: 'US National Archives · The 19th Amendment',
        url: 'https://www.archives.gov/exhibits/featured-documents/amendment-19',
      },
      {
        name: 'OpenStax · Resistance, Civil Rights, and Democracy',
        url: 'https://openstax.org/books/world-history-volume-2/pages/12-5-resistance-civil-rights-and-democracy',
      },
    ],
  },
  {
    id: 'photograph',
    title: 'What was outside the frame?',
    date: '1936',
    year: 1936,
    place: 'Nipomo',
    coords: [-120.48, 35.04],
    topic: 'Visual evidence',
    lead: 'You have probably seen a photograph of a mother looking into the distance as two children turn away. What changes when you see the other exposures?',
    story: [
      'In 1936 Dorothea Lange photographed Florence Owens Thompson and her children in a California agricultural camp during the Great Depression. The image known as Migrant Mother became a widely circulated representation of hardship. It was one of a sequence, made during federally sponsored documentary work.',
      'Different distances and arrangements change how much of the shelter, family and surroundings a viewer can see. Captions and later recollections also differ. A single powerful image can communicate distress while offering limited evidence about the family’s income, the causes of migration or what Thompson wanted the public to know.',
    ],
    lens: 'Selection is part of publication. Preserving a sequence, its dates, captions and later edits lets another reader inspect decisions that disappear when an archive presents only a favourite image.',
    prompt:
      'Compare two exposures in the Library of Congress guide. Describe a visible difference, an effect on interpretation and a claim you would withhold.',
    sample:
      'A wider view shows more of the setting. A tighter crop concentrates attention on faces and gesture. Neither framing lets me infer the subject’s exact thoughts or agreement with a later caption.',
    question:
      'What is the main value of comparing several exposures from Lange’s sitting with Thompson?',
    options: [
      'They reveal framing choices behind the familiar image',
      'They reveal the family’s exact weekly earnings',
      'They settle which later caption the family approved',
    ],
    answer: 0,
    hints: {
      '1': 'Several views can show more belongings. Which question would require a wage record or household account?',
      '2': 'A change in framing can be seen. The family’s view of a published caption requires another kind of evidence.',
    },
    reason:
      'Differences within the sequence let us study selection. Other questions still need independent records.',
    sources: [
      {
        name: 'Library of Congress · Migrant Mother photographs',
        url: 'https://guides.loc.gov/migrant-mother',
      },
      {
        name: 'OpenStax · The Great Depression',
        url: 'https://openstax.org/books/world-history-volume-2/pages/12-3-the-great-depression',
      },
    ],
  },
]
