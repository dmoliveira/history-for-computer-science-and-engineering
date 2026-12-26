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
      'On 24 May 1844 Samuel Morse sent a celebrated message from Washington to Baltimore. Alfred Vail sent it back. The Library of Congress describes four tapes, an outgoing and an incoming record for each direction. Annie Ellsworth had chosen the text. She also traced letters in ink over Morse’s pencil. On a single physical strip, the machine’s marks and a person’s annotations tell different stories.',
      'A short gap groups signals inside one letter. A longer gap separates letters. Operators learned to recognise the rhythm by practice. American Morse and the later international code differ. Our lab uses the international timing convention. Decoding an 1844 tape requires evidence of the code used on that line.',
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
        name: 'Library of Congress · Washington telegraph strip, 24 May 1844, mcc.019',
        url: 'https://www.loc.gov/item/mcc.019/',
        kind: 'Object',
        supports: [1],
        note: 'Locate the description of four tapes and the ink over pencil. Which of the four does this item represent? Who selected the words?',
      },
      {
        name: 'ITU · International Morse code, Recommendation M.1677-1 (2009)',
        url: 'https://www.itu.int/rec/R-REC-M.1677-1-200910-I/en',
        kind: 'Document',
        supports: [2],
        note: 'Open the English PDF and read the spacing rules in §§2.1–2.4. Check the lab’s one, three and seven units against this modern convention.',
      },
      {
        name: 'Library of Congress · Telecommunications history',
        url: 'https://guides.loc.gov/telecommunications-industry/history',
        kind: 'Overview',
        note: 'Compare the 1844 demonstration with the later expansion of telegraph service. A working line and a widely available network have different dates.',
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
      'During the First World War, belligerent states mobilised labour, transport, finance and food. Women expanded their presence in munitions production and other occupations. Many already worked for wages before the war. Colonial troops and labourers sustained European empires across several theatres.',
      'In July 1915 a procession in London called for women to be allowed to take on war work. Other organisers campaigned for peace. Imagine using a photograph of that procession to count women working in factories. The image would show a public demand, while the employment question requires records from workplaces.',
      'After the armistice many women lost wartime jobs. The 1918 Representation of the People Act had given some women the parliamentary vote in Britain. They had to be at least 30 and meet further conditions, including rules tied to property. A simple story of a reward for service misses both women who worked but could not vote and the long campaign that preceded the war.',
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
        name: 'OpenStax · World History 2, §11.4 · War on the Homefront',
        url: 'https://openstax.org/books/world-history-volume-2/pages/11-4-war-on-the-homefront',
        kind: 'Overview',
        supports: [1],
        note: 'Find two types of wartime work. Does the account say whether the same workers had been employed before mobilisation?',
      },
      {
        name: 'Imperial War Museums · Women, War and Peace timeline (PDF)',
        url: 'https://www.iwm.org.uk/sites/default/files/fies/2021-07/timeline_women_war_peace.pdf',
        kind: 'Overview',
        supports: [2, 3],
        note: 'Find the War Service Procession and the entry about the vote. Compare what the campaigners demanded with the limits of the later law.',
      },
      {
        name: 'House of Commons Library · Votes for some women and all men',
        url: 'https://commonslibrary.parliament.uk/research-briefings/cbp-11777/',
        kind: 'Overview',
        supports: [3],
        note: 'Find the age and property rules introduced in 1918. Test the same case twice, once for a 28-year-old woman and once for a woman aged 31. What else must you know?',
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
      'On 14 November 1922 the British Broadcasting Company began regular broadcasts from London’s 2LO transmitter. A group of radio manufacturers had founded the company. Interesting programmes gave customers a reason to buy receivers. In 1927 a Royal Charter made the BBC a public corporation. Technical reach and the rules governing a broadcaster could change independently.',
      'The National Science and Media Museum reports 19,594 radio licences in Britain at the end of 1922 and more than five million ten years later. What increased? A licence count cannot tell us who listened to a particular programme. Families and neighbours could gather around a shared set. Reception varied. A receiver might sit unused.',
      'Letters to a station reveal what some listeners chose to tell it. Comparing the letters with schedules and household surveys could help identify whose responses are missing.',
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
        name: 'National Science and Media Museum · BBC collections and early broadcasting',
        url: 'https://blog.scienceandmediamuseum.org.uk/bbc-collection-acquisition-history-of-the-bbc/',
        kind: 'Overview',
        supports: [1, 2],
        note: 'Find the 2LO transmitter, licence totals and Royal Charter. Which records concern a transmitter, which concern institutions and which concern receivers?',
      },
      {
        name: 'OpenStax · World History 2, §12.1 · Recovering from World War I',
        url: 'https://openstax.org/books/world-history-volume-2/pages/12-1-recovering-from-world-war-i',
        kind: 'Overview',
        note: 'Read the discussion of popular culture between the wars. Which other media might compete for the same evening audience?',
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
      'British colonial rules controlled the production and sale of salt. On 12 March 1930 Mohandas Gandhi and fellow marchers left Sabarmati Ashram. They arrived in Dandi on 5 April. Gandhi broke the salt law the next morning. Treating arrival and civil disobedience as one event would hide a choice about when to act.',
      'A march gave people time to gather and report on events along the route. Other people made salt far from that route. In Bombay, Kamaladevi Chattopadhyay and other women organised their own actions at the seashore. A map following only Gandhi would leave them out.',
      'A photograph can travel even further from its setting. Historian Malavika Karlekar distinguishes a picture of Gandhi at Bhimrad on 9 April from the Dandi event three days earlier. A familiar gesture is a poor substitute for a checked caption.',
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
        name: 'Gandhi Heritage Portal · The Dandi March, March–April 1930',
        url: 'https://gandhiheritageportal.org/dandi-march-details',
        kind: 'Overview',
        supports: [1],
        note: 'Compare the dated entries for 5 and 6 April with their references to Gandhi’s collected works. The chronology is a later arrangement of records.',
      },
      {
        name: 'Malavika Karlekar · A Fistful of Salt',
        url: 'https://www.mkgandhi.org/articles/a-fistful-of-salt.php',
        kind: 'Research',
        supports: [2, 3],
        note: 'Compare the captions for 6 and 9 April. Then locate the account of women going to Chowpatty. Who is visible in the photograph and who is named in the text?',
      },
      {
        name: 'OpenStax · World History 2, §12.5 · Resistance, Civil Rights, and Democracy',
        url: 'https://openstax.org/books/world-history-volume-2/pages/12-5-resistance-civil-rights-and-democracy',
        kind: 'Overview',
        note: 'Place the march within the longer struggle against colonial rule. Compare the scale of that narrative with the daily chronology.',
      },
    ],
  },
  {
    id: 'deportations',
    title: 'Reading a deportation record',
    date: '1941 – 1945',
    year: 1942,
    place: 'Warsaw, occupied Poland',
    coords: [21, 52.23],
    topic: 'Genocide & responsibility',
    lead: 'An administrative document may call a journey a resettlement. What happens when a historian compares that wording with a survivor’s testimony?',
    story: [
      'During the Holocaust, Nazi Germany and its allies and collaborators murdered six million Jews. The regime also persecuted and murdered millions of other people. German authorities used words such as “resettlement” to disguise forced deportations to killing centres. Police, railway officials and civil administrators carried out these decisions.',
      'Vladka Meed, a Jewish resistance worker in the Warsaw ghetto, later described the deportation of her mother and brother to Treblinka. Her testimony brings family relationships into view and helps us ask what people could know at the time. It preserves a particular person’s experience of persecution.',
      'A perpetrator’s list might establish a name and a date while concealing coercion and murder. A missing entry cannot establish that a person was safe. Read administrative records alongside testimony, letters and community histories. Be explicit about whose words you use and what remains unknown.',
    ],
    lens: 'Systems distribute tasks among many institutions. Describing that division of work should preserve the agency of the people who ordered and carried out persecution. Avoid reducing victims to entries or framing a deportation as an optimisation exercise.',
    prompt:
      'Write a two-sentence label for a reader encountering the euphemism “resettlement” in a Nazi deportation record. Identify the authorities responsible, explain the coercion and name one limit of the document.',
    sample:
      'Nazi authorities used “resettlement” to conceal the forced deportation of Jews to killing centres. A list can preserve names while leaving out family relationships and what people knew as they were forced from their homes.',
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
        name: 'US Holocaust Memorial Museum · Deportations to Killing Centers',
        url: 'https://encyclopedia.ushmm.org/content/en/article/deportations-to-killing-centers',
        kind: 'Overview',
        supports: [1],
        note: 'The key facts explain the euphemism and the role of the railway. You can work from that text alone. This page discusses persecution and mass murder.',
      },
      {
        name: 'US Holocaust Memorial Museum · Vladka Meed on her mother and brother’s deportation',
        url: 'https://encyclopedia.ushmm.org/content/en/oral-history/vladka-fagele-peltel-meed-describes-the-deportation-of-her-mother-and-brother-from-the-warsaw-ghetto-to-treblinka',
        kind: 'Testimony',
        supports: [2],
        note: 'Optional oral history and transcript about family separation and murder. If you choose to read it, distinguish what Meed recalls knowing then from what she learned later.',
      },
      {
        name: 'US Holocaust Memorial Museum · Deportations of German, Austrian and Czech Jews',
        url: 'https://encyclopedia.ushmm.org/content/en/timeline-event/holocaust/1939-1941/deportations-of-german-austrian-and-czech-jews',
        kind: 'Overview',
        note: 'For a second setting, compare the dates and authorities involved in deportations from the German Reich. Keep this chronology separate from events in Warsaw.',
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
      'Look one step earlier. The instructions to enumerators distinguish a dwelling from the families living inside it. For a dwelling with several families, the answer to inquiry B was entered on the first family’s schedule and omitted on the others. A blank could mean “recorded elsewhere”. Treating every blank as a mistake would damage the record.',
      'Officials also defined categories for race that reflected the politics of their time. An electrical counter could repeat a classification consistently without establishing that it represented a person’s own description. Careful interpretation starts with the form and its instructions.',
    ],
    lens: 'Validation has several layers. A circuit can count a hole correctly even if the wrong position was punched. A correctly punched response can still be an inadequate description of someone’s circumstances.',
    prompt:
      'Three families live in one dwelling. Under inquiry B, what should the three schedules contain? Design a check that distinguishes an expected blank from a missing response on the first schedule.',
    sample:
      'Record 3 on the first schedule and leave the next two entries blank. Group by dwelling and preserve family order. Flag a missing first value, a second stated total or a disagreement between the stated total and the number of family schedules.',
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
        kind: 'Object',
        supports: [1],
        note: 'Trace how a pin, a punched hole and an electrical contact affected a dial. What work had already been done by the enumerator and the person punching cards?',
      },
      {
        name: 'US Census Bureau · 1890 Instructions to Enumerators, inquiries A–C and 4',
        url: 'https://www.census.gov/programs-surveys/decennial-census/technical-documentation/questionnaires/1890/1890-instructions.html',
        kind: 'Document',
        supports: [2, 3],
        note: 'Find B, the number of families in a dwelling, then C, the number of people. Compare the directions for the first and subsequent schedules. Inquiry 4 contains offensive historical terms. Who was instructed to assign a category?',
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
      'On 18 August 1920 Tennessee became the thirty-sixth state to ratify the Nineteenth Amendment to the US Constitution. The amendment prohibited denying or abridging citizens’ voting rights on account of sex. Women in some states already voted. Elsewhere, ratification was only one step on the way to the polls.',
      'In Florida the following month, educator Mary McLeod Bethune organised a voter registration drive for Black women despite threats from the Ku Klux Klan. Reading the amendment alone would miss her work and the intimidation it confronted. A registration ledger might include successful applicants but leave no entry for someone deterred by a threat.',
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
        kind: 'Document',
        supports: [1],
        note: 'Compare the amendment’s two sections with the archive’s account of ratification. What conduct does it prohibit and who has power to enforce it?',
      },
      {
        name: 'US National Park Service · Mary McLeod Bethune',
        url: 'https://www.nps.gov/people/mary-mcleod-bethune.htm',
        kind: 'Overview',
        supports: [2],
        note: 'Search the biography for September 1920. Separate the fact of a registration drive from a claim about how many people ultimately cast a ballot.',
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
      'In March 1936 Dorothea Lange photographed Florence Owens Thompson and her children in a California agricultural camp. The picture known as Migrant Mother was one of several exposures. The Library of Congress explains that staff assigned the negative numbers later. Sorting by those numbers would not recover the order in which Lange pressed the shutter.',
      'Look at entries 1 and 1a in the Library’s series. A thumb visible near the right foreground in one version was removed in the other. These are versions of the same image. The wider scene showing the shelter is a different exposure. Retouching and moving a camera change the record in different ways.',
      'In 1960 Lange recalled the encounter. A daughter later remembered Thompson’s strength, and the Library’s guide describes her work organising farm labourers. Try writing a caption that includes that work. The picture stays the same, but the person in it has a history beyond the moment the photographer chose.',
    ],
    lens: 'Selection is part of publication. Preserving a sequence, its dates, captions and later edits lets another reader inspect decisions that disappear when an archive presents only a favourite image.',
    prompt:
      'Compare two exposures in the Library of Congress guide. Describe a visible difference, an effect on interpretation and a claim you would withhold.',
    sample:
      'The wide exposure shows ropes, a chair and the shelter opening. In the close view, the children’s turned heads frame their mother’s face. The change in viewpoint makes the surroundings less visible. Neither picture gives me access to Thompson’s exact thoughts.',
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
        kind: 'Overview',
        supports: [1],
        note: 'Find the paragraph about the Graflex camera and the later numbering of negatives. Why can catalogue order mislead a viewer?',
      },
      {
        name: 'Library of Congress · Lange, Migrant Mother series, images 1 and 1a',
        url: 'https://guides.loc.gov/migrant-mother/images',
        kind: 'Object',
        supports: [2],
        note: 'Locate images 1 and 1a. Read the note about the thumb before comparing a wider exposure. Record an identifier so another student can find the same version.',
      },
      {
        name: 'Library of Congress · Exploring contexts, Migrant Mother',
        url: 'https://guides.loc.gov/american-women-prints-photographs/understanding-pictorial-collections/contexts',
        kind: 'Testimony',
        supports: [3],
        note: 'Read Lange’s 1960 recollection alongside the later comment by Thompson’s daughter. Whose words are quoted, whose are paraphrased and what can the pictures verify?',
      },
    ],
  },
]
