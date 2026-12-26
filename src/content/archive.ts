export type Photograph = {
  file: string
  label: string
  width: number
  height: number
  alt: string
}
export type Inspection = {
  name: string
  question: string
  reading: string
  focus: [x: number, y: number, zoom: number]
  image?: number
}
export type Exhibit = {
  lesson: string
  title: string
  where: string
  date: string
  medium: string
  source: string
  catalogue: string
  scope: string
  images: Photograph[]
  details: Inspection[]
  task: string
}
export const exhibits: Exhibit[] = [
  {
    lesson: 'reading-traces',
    title: 'A flint biface',
    where: 'Deir el-Bahri, Egypt',
    date: 'c. 400,000–240,000 BCE',
    medium: 'Flint',
    source: 'The Metropolitan Museum of Art · 06.322.48',
    catalogue: 'https://www.metmuseum.org/art/collection/search/573096',
    scope:
      'This Egyptian tool is much later than the Oldowan examples in the lesson. Use it to practise recognising fracture surfaces. A similar mark does not date another stone.',
    images: [
      {
        file: 'flint',
        label: 'One face',
        width: 1467,
        height: 2200,
        alt: 'An oval brown flint tool with a deeply hollowed face on the right, intersecting ridges and an irregular edge.',
      },
    ],
    details: [
      {
        name: 'A broad hollow',
        question: 'Where does the dark surface on the right end?',
        reading:
          'A ridge divides the hollow from a lighter face. The change in angle gives the two surfaces different tones in this light. A single photograph cannot tell us their depth.',
        focus: [0.684, 0.486, 3.1],
      },
      {
        name: 'The worked edge',
        question: 'Follow the left edge. Does one smooth line describe it?',
        reading:
          'Several small facets interrupt the outline. Their arrangement is more informative about shaping than a single sharp corner would be. We would need the other face to follow those scars around the edge.',
        focus: [0.264, 0.413, 3.8],
      },
      {
        name: 'Overlapping surfaces',
        question: 'Which lines disappear into another surface near the lower tip?',
        reading:
          'A curved hollow ends against a flatter surface. Intersections suggest an order of removals. A rotating view or a physical refit would let us check it.',
        focus: [0.51, 0.751, 3.6],
      },
    ],
    task: 'Sketch two ridges. Write one claim about how they formed and a separate claim about how the tool might have been used. Which claim would require microscopic wear traces?',
  },
  {
    lesson: 'clay-accounts',
    title: 'An account in clay',
    where: 'Mesopotamia, probably Uruk',
    date: 'c. 3100–2900 BCE',
    medium: 'Clay',
    source: 'The Metropolitan Museum of Art · 1988.433.2',
    catalogue: 'https://www.metmuseum.org/art/collection/search/327384',
    scope:
      'The museum suggests this tablet concerns barley and emmer wheat. A likely commodity still leaves the direction of a transaction uncertain. The early text gives few clues about the action.',
    images: [
      {
        file: 'tablet',
        label: 'Tablet',
        width: 1650,
        height: 2200,
        alt: 'A small clay tablet divided by straight ruling. Round indentations and angular signs sit in compartments above and below a long line.',
      },
    ],
    details: [
      {
        name: 'Groups of marks',
        question: 'Which impressions are alike, and how are they arranged?',
        reading:
          'Two small round impressions sit next to one another at the upper left. Larger round marks sit in a neighbouring compartment. Counting visible depressions is a first step. Assigning values requires the sign conventions.',
        focus: [0.432, 0.402, 4.5],
      },
      {
        name: 'Dividing lines',
        question: 'Do the vertical lines above the long rule continue below it?',
        reading:
          'Some vertical divisions stop at the horizontal line. A rectangular spreadsheet with a fixed column count would impose a regularity that the surface does not show.',
        focus: [0.47, 0.489, 3.7],
      },
      {
        name: 'A branching sign',
        question: 'What makes this sign look like a plant?',
        reading:
          'Short slanting strokes meet a central line near the lower edge. The resemblance gives us a hypothesis. Identifying a particular grain needs comparisons with other tablets.',
        focus: [0.406, 0.619, 5.1],
      },
    ],
    task: 'Draw a record format for two neighbouring compartments. Keep the visible signs, a proposed reading and your confidence in separate fields. Leave room for more than one interpretation.',
  },
  {
    lesson: 'athens',
    title: 'An owl from Athens',
    where: 'Athens, Attica',
    date: '449–440 BCE',
    medium: 'Silver · 2.3 cm across',
    source: 'The Cleveland Museum of Art · 1941.296',
    catalogue: 'https://www.clevelandart.org/art/1941.296',
    scope:
      'One silver tetradrachm appears twice here. The museum places the two faces side by side. The symbols helped identify Athens to people who might never have voted in its Assembly.',
    images: [
      {
        file: 'silver',
        label: 'Both faces',
        width: 2400,
        height: 1183,
        alt: 'A silver coin shown on both sides. Athena in a decorated helmet faces right on the left image. An owl, a sprig, a crescent and Greek letters occupy the other side.',
      },
    ],
    details: [
      {
        name: 'The helmet',
        question: 'How does the maker fit a recognisable head into such a small field?',
        reading:
          'A profile, a large eye and a patterned helmet fill almost the entire face. Recognising the goddess as Athena draws on the repeated use of these features on comparable coins.',
        focus: [0.238, 0.408, 2.65],
      },
      {
        name: 'The owl',
        question: 'Do the owl’s feet and eyes face the same direction?',
        reading:
          'The wings and feet stretch along the profile of the body, while the two round eyes face the viewer together. The design remains distinctive even when reduced to the size of a coin.',
        focus: [0.732, 0.441, 3.15],
      },
      {
        name: 'A short inscription',
        question: 'Which marks to the right of the owl abbreviate the city’s name?',
        reading:
          'The three letters ΑΘΕ appear in a vertical group. The catalogue connects them to Athens. Neither the portrait nor the name tells us who enjoyed citizenship.',
        focus: [0.872, 0.593, 4.2],
      },
    ],
    task: 'Design two short museum labels. Use the coin alone for a claim about civic identity. Use the Athens lesson to add a claim about who had a voice. Name the extra evidence in your second label.',
  },
  {
    lesson: 'baghdad',
    title: 'A sky in brass',
    where: 'Yemen',
    date: '690 AH · 1291 CE',
    medium: 'Brass and silver',
    source: 'The Metropolitan Museum of Art · 91.1.535a–h',
    catalogue: 'https://www.metmuseum.org/art/collection/search/444408',
    scope:
      'An inscription attributes this astrolabe to the Rasulid prince ‘Umar ibn Yusuf. It belongs to a later place and century than the Baghdad translators. It offers a comparison of how knowledge could travel in writing and in an instrument.',
    images: [
      {
        file: 'astrolabe',
        label: 'Front',
        width: 1647,
        height: 2200,
        alt: 'A round metal instrument with an openwork suspension piece, a finely divided rim and a pierced network of lines over engraved scales.',
      },
    ],
    details: [
      {
        name: 'The outer scale',
        question: 'Where can a user read small differences in position?',
        reading:
          'Repeated divisions encircle the rim. A user can compare a moving part with those divisions. The width of the ticks alone cannot establish the precision of a measurement.',
        focus: [0.323, 0.709, 4.3],
      },
      {
        name: 'Layers of information',
        question: 'Which marks lie on top and which are visible through gaps?',
        reading:
          'Pierced metal sits above a field of finer lines. The two layers allow a changing relationship to be read against a reference. The photograph freezes one setting.',
        focus: [0.504, 0.552, 4.4],
      },
      {
        name: 'A place to suspend it',
        question: 'What makes the top distinct from a purely circular ruler?',
        reading:
          'A projecting openwork section leads to a small loop. It gives the instrument a suspension point. An astrolabe could help determine the time from an observed altitude, but the loop alone tells us little about how this example was used.',
        focus: [0.459, 0.329, 3.35],
      },
    ],
    task: 'Compare a written instruction with an engraved scale. For each, find one piece of knowledge carried by the object and one skill a learner would still need from a teacher.',
  },
  {
    lesson: 'khipu',
    title: 'A record made of cords',
    where: 'Peru',
    date: 'c. 1400–1532',
    medium: 'Knotted cotton and wool',
    source: 'The Cleveland Museum of Art · 1940.469',
    catalogue: 'https://www.clevelandart.org/art/1940.469',
    scope:
      'The museum measures this Inka khipu at about 113 by 137 centimetres. The mount spreads the cords so we can inspect them. Their position on this display need not match the arrangement during use.',
    images: [
      {
        file: 'khipu',
        label: 'Mounted view',
        width: 3000,
        height: 2492,
        alt: 'Many fine cords in light and dark groups fan outward from a curved central line. Knots appear at varying intervals along the hanging cords.',
      },
    ],
    details: [
      {
        name: 'A common support',
        question: 'Where do many of the thin cords meet?',
        reading:
          'Follow a single cord from the outside towards the central curve. Attachment preserves an order even when two loose ends cross. Recording coordinates in the photograph would miss that relationship.',
        focus: [0.492, 0.452, 4.9],
      },
      {
        name: 'Intervals between knots',
        question: 'Do the knots fall at the same distance from the support?',
        reading:
          'On the right several cords carry knots at different positions. A count of knots alone would lose the spacing, grouping and order needed for a numerical reading.',
        focus: [0.747, 0.443, 4.1],
      },
      {
        name: 'Groups and colour',
        question: 'Where does a group of dark cords give way to lighter ones?',
        reading:
          'At the bottom, groups of darker and paler fibres sit beside one another. A difference in appearance is observable. It takes further evidence to associate it with a particular commodity or community.',
        focus: [0.457, 0.712, 3.75],
      },
    ],
    task: 'Sketch three neighbouring cords. Record their order, attachments and gaps as carefully as their knots. Exchange your description with a classmate and see whether they can reconstruct the pattern.',
  },
  {
    lesson: 'loom',
    title: 'A portrait woven in silk',
    where: 'Lyon, France',
    date: '1839',
    medium: 'Woven silk',
    source: 'The Metropolitan Museum of Art · 31.124',
    catalogue: 'https://www.metmuseum.org/art/collection/search/222531',
    scope:
      'Michel-Marie Carquillat wove this portrait of Joseph Marie Jacquard for Didier, Petit et Cie after a painting by Claude Bonnefond. The sitter, painter, weaver and manufacturer played different roles.',
    images: [
      {
        file: 'silk',
        label: 'Silk portrait',
        width: 2553,
        height: 3000,
        alt: 'A monochrome woven portrait of a seated man beside a worktable and a window. An inscription appears below the scene inside a light silk border.',
      },
    ],
    details: [
      {
        name: 'Light through fabric',
        question: 'How can you tell there is a curtain in front of the window?',
        reading:
          'The rectangular panes are still visible behind softer folds. By varying adjacent threads a weaver could suggest a transparent material on an opaque surface.',
        focus: [0.292, 0.308, 5.5],
      },
      {
        name: 'A shaded sleeve',
        question: 'How does the sleeve become round on a flat surface?',
        reading:
          'Bands of light and dark change gradually across the arm. Compare this result with the small repeating pattern in the loom lab. The lab selects threads but leaves out the many choices needed to produce tonal shading.',
        focus: [0.601, 0.449, 5],
      },
      {
        name: 'The dedication',
        question: 'Whose name fills the most space below the picture?',
        reading:
          'The prominent lettering memorialises Jacquard. The collection record helps us identify the other people responsible for making and commissioning this object.',
        focus: [0.488, 0.865, 3.3],
      },
    ],
    task: 'Draw a chain from the painted design to the woven portrait. Mark one human decision at each step. Which choices could you recover from the loom’s punched cards alone?',
  },
  {
    lesson: 'photograph',
    title: 'Two views of Nipomo',
    where: 'California, United States',
    date: 'March 1936',
    medium: 'Two photographs by Dorothea Lange',
    source: 'Library of Congress · FSA/OWI Collection',
    catalogue: 'https://guides.loc.gov/migrant-mother/images',
    scope:
      'Lange photographed Florence Owens Thompson and her family during the Great Depression. The Library identifies this close view as retouched. The wider photograph is a separate exposure. Negative numbers do not tell us which came first.',
    images: [
      {
        file: 'lange',
        label: 'Close view',
        width: 821,
        height: 1024,
        alt: 'Florence Owens Thompson sits with a hand near her chin. Two children turn away beside her shoulders. An infant lies across her lap.',
      },
      {
        file: 'shelter',
        label: 'Wide view',
        width: 1024,
        height: 822,
        alt: 'The family sits around the opening of a fabric shelter. Ropes extend to the sides. A chair, cases, open ground and trees are visible.',
      },
    ],
    details: [
      {
        name: 'Where the eye goes',
        question: 'Whose faces can you see clearly in the close view?',
        reading:
          'The children beside Thompson turn away. Their heads and her raised hand frame her face. A viewer can describe her gaze without claiming to know what she thought.',
        focus: [0.48, 0.411, 1.72],
        image: 0,
      },
      {
        name: 'Beyond the shoulders',
        question: 'Which details of the living space become visible in the wider exposure?',
        reading:
          'The edges of a shelter, its ropes and the open ground come into view. They locate a group of people in a temporary setting. The photograph alone does not supply their wages or the duration of their stay.',
        focus: [0.503, 0.543, 1.36],
        image: 1,
      },
      {
        name: 'What the caption adds',
        question:
          'The catalogue describes a mother of seven. Could this frame alone establish that number?',
        reading:
          'A chair and cases appear near the opening. The names, family relationships and circumstances depend on other records. Compare the captions in the Library’s series with the details you can point to.',
        focus: [0.526, 0.735, 2.25],
        image: 1,
      },
    ],
    task: 'Compare the two exposures of Florence Owens Thompson and her family. Write an observation both pictures support, a claim supported by only one and a question you would want to ask Thompson herself.',
  },
  {
    lesson: 'apollo',
    title: 'Inside Mission Control',
    where: 'Houston, United States',
    date: 'July 1969',
    medium: 'Photograph · Apollo 11',
    source: 'NASA · Johnson Space Center · S69-39593',
    catalogue: 'https://images.nasa.gov/details/S69-39593',
    scope:
      'NASA identifies this view as Mission Control during the Apollo 11 moonwalk. It shows the working environment after the landing. For the earlier computer alarms, compare the time-stamped account in the lesson.',
    images: [
      {
        file: 'control',
        label: 'Control room',
        width: 1920,
        height: 1265,
        alt: 'People sit and stand among several stepped rows of consoles. Bright shared screens fill parts of the far wall and smaller displays sit in front of individual positions.',
      },
    ],
    details: [
      {
        name: 'Shared displays',
        question: 'Where could several rows look for the same information?',
        reading:
          'Large displays occupy the far wall. Many seats face that direction. Display size and position support a claim about visibility, although the photograph cannot tell us who was looking at a given moment.',
        focus: [0.285, 0.314, 2.6],
      },
      {
        name: 'Local workstations',
        question: 'How does the information available at a desk differ from the wall view?',
        reading:
          'The foreground consoles have smaller screens and controls close to an operator. Similar-looking stations could carry different data. A console diagram would help identify their functions.',
        focus: [0.391, 0.842, 2.8],
      },
      {
        name: 'People between positions',
        question: 'Can you identify a chain of command from where people stand?',
        reading:
          'Some figures stand behind seated colleagues. That is a spatial relationship. An account of who took a decision needs another source such as a transcript of a voice loop or a mission log.',
        focus: [0.764, 0.554, 2.6],
      },
    ],
    task: 'Diagram a possible path from a local reading to a shared decision. Use solid lines for visible equipment and dashed lines for communication you infer. Which part of the diagram would a transcript help you check?',
  },
]
export const exhibitFor = (id: string) => exhibits.find((item) => item.lesson === id)
export const archivePath = (item: Exhibit) => '#/archive/' + item.lesson
export const archiveImage = (image: Photograph, small = false) =>
  './archive/' + image.file + (small ? '-small' : '') + '.webp'
