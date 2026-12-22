export type Semester = { term: string; courses: string[] }

// Keep completed and current courses separate; do not present planned courses as completed.
export const courses: Semester[] = [
  {
    term: 'fall 2026',
    courses: [
      '[cs 61a](https://cs61a.org/fa26/): structure & interpretation of computer programs (via cs 47a)',
      '[cs 61b](https://fa26.datastructur.es/): data structures & algorithms (via cs 47b)',
      '[math 56](https://math.berkeley.edu/~apaulin/56%20%28Fall%202025%29.html): linear algebra (geometric)',
      '[data 198](https://dssdecal.org/fa26/): data science decal',
      '[demog 110](https://www.demog.berkeley.edu/courses/#110:~:text=Seminars%20%28Various%20Topics%29-,110,Introduction%20to%20Population%20Analysis,-C126): introduction to population analysis',
      '[cdss 198](https://classes.berkeley.edu/node/527584): careers in computing & data science seminar',
      '[data 197](https://undergraduate.catalog.berkeley.edu/courses/1586121/overview-aoYks): internship-credit class',
      '[dutch 171ac](https://undergraduate.catalog.berkeley.edu/courses/1050641): from new amsterdam to new york: race, culture, and identity in new netherland',
    ],
  },
  {
    term: 'summer 2026 (transfer coursework)',
    courses: [
      'data 8 equivalent: foundations of data science (folsom lake college)',
      'cs 61a equivalent: structure & interpretation of computer programs (diablo valley college)',
      'linear algebra (west valley college)',
    ],
  },
  {
    term: 'earlier selected coursework',
    courses: [
      'machine learning & natural language processing (folsom lake college)',
      'data structures and embedded programming (sierra college)',
      'calculus, statistics, and discrete mathematics',
    ],
  },
]
