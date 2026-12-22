export type Semester = { term: string; courses: string[] }

// Keep completed and current courses separate; do not present planned courses as completed.
export const courses: Semester[] = [
  {
    term: 'fall 2026',
    courses: [
      'demog 110: introduction to population analysis',
      'dutch 171ac: from new amsterdam to new york: race, culture, and identity in new netherland',
      'cdss 198: careers in computing & data science seminar',
      'cs 61a: structure & interpretation of computer programs (via cs 47a)',
      'data 198: data science decal',
      'math 56: linear algebra (geometric)',
      'cs 61b: data structures (via cs 47b)',
      'data 197: internship-credit class',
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
