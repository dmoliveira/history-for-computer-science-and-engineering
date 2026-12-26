import type { Period } from './types.ts'

export const eras: Period[] = [
  {
    id: 'origins',
    title: 'Human origins',
    span: 'Before 3500 BCE',
    alt: 'Two gatherers look over a valley from a rock shelter.',
    intro:
      'How much of a life can a stone tell us? Learn to distinguish a trace from an explanation, then follow people as they moved, made tools and changed landscapes.',
    project: 'Build a museum case for an uncertain past',
    brief:
      'A local museum has room for three objects and one audio guide. Help visitors see how a confident story can grow from very little evidence.',
    tasks: [
      'Choose three traces from two lessons. Record the find location, date range and institution for each. Include one material unlikely to survive.',
      'Write a 60-word label for each trace. Use a different colour for observation and inference. Draft a rival interpretation for one label.',
      'Ask a reader which claim they trust least. Revise the labels and record or script a 90-second guide explaining what evidence would settle the disagreement.',
    ],
    lab: 'Excavate a site',
    labIntro: 'Peel back layers of an imaginary site and put finds in relative order.',
    bridge: 'If a tool preserves only one part of an activity, what might a written account hide?',
  },
  {
    id: 'cities',
    title: 'The first cities',
    span: '3500 – 1000 BCE',
    alt: 'A square-sailed boat passes palms and the pyramids of Giza.',
    intro:
      'When thousands of strangers live together, how does a city remember what it owes? Read accounts, inspect drains and follow labour from a quarry to a public monument.',
    project: 'Design an auditable grain store',
    brief:
      'A storekeeper and a household disagree over their last delivery. Design a record system that both can challenge. Treat it as a design experiment inspired by ancient accounts.',
    tasks: [
      'Describe two surviving records or structures. Separate what each tells you about storage from what you assume about ownership.',
      'Make ten fictional deposits and withdrawals with a unit, claimant, witness and correction history. Swap one unit halfway through and reconcile the balance.',
      'Exchange ledgers with a peer or audit yours after a week. Explain one fraud the design could reveal and one unfair allocation it could faithfully preserve.',
    ],
    lab: 'Balance a granary',
    labIntro: 'Track grain, spoilage and rations on a storehouse ledger.',
    bridge: 'Can standard measures hold together places too far apart to share a storehouse?',
  },
  {
    id: 'empires',
    title: 'Classical empires',
    span: '1000 BCE – 500 CE',
    alt: 'A rider follows a mountain wall towards a watchtower in China.',
    intro:
      'Roads, inscriptions and aqueducts made power visible. Test the engineering, and look for people who worked, traded or resisted along the way.',
    project: 'Audit a public work',
    brief:
      'Make a case for maintaining a route or water supply. Your audience includes the people who pay for it and the people who work on it.',
    tasks: [
      'Map one documented road or aqueduct. Mark a physical constraint and one group missing from the official account.',
      'Build two alternatives using the lab or a scale drawing. Label assumptions, units, a maintenance cost and a failure that the model cannot predict.',
      'Write a one-page public hearing with two conflicting recommendations. Cite a historical source in each and end with the evidence needed to choose.',
    ],
    lab: 'Engineer an aqueduct',
    labIntro: 'Rotate a stone arcade, separate its blocks and set the fall of a water channel.',
    bridge: 'What happens to the same roads when a central government loses control?',
  },
  {
    id: 'networks',
    title: 'Medieval networks',
    span: '500 – 1450 CE',
    alt: 'Scholars compare manuscripts on a terrace above a river city.',
    intro:
      'Sail with the monsoon, follow a manuscript between languages and ask how knowledge travelled when no single state controlled the route.',
    project: 'Trace a travelling idea',
    brief:
      'Build an annotated itinerary for a method, object or text. Show where it changed in transit and how you know.',
    tasks: [
      'Find two independent accounts of an exchange. Extract people, dates, languages and places. Flag any location inferred from a modern map.',
      'Draw a network with at least five nodes and two kinds of edge. Use dashed edges for guesses. Test a missing port or translation.',
      'Present two histories of the journey, one told from a centre and one from an intermediary. Identify the conclusion that changes most.',
    ],
    lab: 'Route a caravan',
    labIntro: 'Compare routes and remove a link from a trading network.',
    bridge: 'How would cheap copies change which versions of a story travelled farthest?',
  },
  {
    id: 'oceans',
    title: 'Oceans & encounters',
    span: '1377 – 1800',
    alt: 'A tall sailing ship crosses a rolling sea towards a distant coast.',
    intro:
      'Books, bullion and people crossed oceans on unequal terms. Compare the ambitions of empires with the testimony of those who navigated, negotiated and resisted.',
    project: 'Publish a two-sided atlas',
    brief:
      'Make a map of an ocean exchange and a second map that exposes the costs hidden by the first. Choose a material commodity.',
    tasks: [
      'Select a cargo and identify a port of production, a port of exchange and an end use. Record the dates and source for each link.',
      'On the second map add coerced labour, ecological change and local resistance wherever the evidence supports them. Mark silences explicitly.',
      'Write a curator’s note explaining one decision about scale and one decision about language. Seek a counterexample to the claim that everyone benefited.',
    ],
    lab: 'Run a print shop',
    labIntro: 'Choose a print run and compare the labour of setting type and copying by hand.',
    bridge: 'When production gets cheaper per unit, who has the means to pay the initial cost?',
  },
  {
    id: 'industry',
    title: 'The industrial age',
    span: '1750 – 1900',
    alt: 'A steam locomotive crosses a canal beside brick textile mills.',
    intro:
      'Factory floors, uprisings and rail timetables changed who could control time. Follow cotton, coal and a punched card through the industrial world.',
    project: 'Write a factory change report',
    brief: 'Reconstruct one production change as a dispute among workers, owners and nearby residents.',
    tasks: [
      'Choose a process and a dated source about its workers. Sketch inputs, operations, waste and the people responsible for each.',
      'Compare two scenarios. Estimate output per hour and one non-monetary cost, then vary your most uncertain input by a quarter.',
      'Present a recommendation from two positions. Explain why a productivity gain might coexist with a worse working day and revise one assumption.',
    ],
    lab: 'Program a loom',
    labIntro: 'Punch a pattern into a card and see a simplified weave take shape.',
    bridge: 'Once a pattern can travel separately from its machine, what else can be encoded?',
  },
  {
    id: 'signals',
    title: 'An age of signals',
    span: '1844 – 1945',
    alt: 'A radio tower rises above a city at twilight.',
    intro:
      'Broadcasts, censuses and bureaucracies made mass coordination possible. Examine the political choices behind the messages, the categories and the silences.',
    project: 'Create a critical broadcast archive',
    brief:
      'Compare the same public event across two media, including the perspective of someone left out of the official record.',
    tasks: [
      'Locate a dated broadcast, poster or report and an independent response. Record audience, author, date and conditions of publication.',
      'Transcribe or describe a short excerpt in your own words. Annotate the choices forced by time, bandwidth or censorship. Preserve the original link.',
      'Design a searchable catalogue entry for each item. Test a query likely to miss one account and revise the vocabulary with an explanation.',
    ],
    lab: 'Send a telegraph',
    labIntro: 'Encode a message, listen to its timing and decode a reply.',
    bridge: 'How might a classification become harder to contest when it moves into software?',
  },
  {
    id: 'digital',
    title: 'The digital world',
    span: '1945 – present',
    alt: 'A communications satellite orbits above the curve of Earth.',
    intro:
      'Follow the work behind a computer, a network and a prediction. Set their familiar origin stories beside the Cold War, independence movements and the material costs of computation.',
    project: 'Write the biography of a system',
    brief:
      'Pick a digital service you use and trace one request through its infrastructure and institutions. Build a public exhibit or a private portfolio.',
    tasks: [
      'Choose an everyday action. Trace hardware, software, standards and labour to at least three historical decisions. Use a technical document and a social history.',
      'Build a diagram or a small simulation with a failure case. Compare performance with access, energy or another cost. Distinguish measured values from assumptions.',
      'Review your first museum case. Write 500 words on what a future historian could infer from your system’s traces. Add a bibliography, counterargument and one revision prompted by feedback.',
    ],
    lab: 'Switch packets',
    labIntro: 'Step through delivery, delay and reassembly on parallel paths.',
    bridge:
      'Which traces of today’s networks might survive for an archaeologist a thousand years from now?',
  },
]
