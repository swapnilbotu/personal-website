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
    term: 'prior coursework',
    courses: [
      'cisd 351: data science foundations (uc berkeley data 8 equivalent) [folsom lake college]',
      'cisd 412: computer vision [folsom lake college]',
      'ai 312: natural language processing i [folsom lake college]',
      'cisd 300: intro to ai & data science [folsom lake college]',
      'csci 26: discrete structures [sierra college]',
      'csci 66: oop using c++ [sierra college]',
      'csci 46: system programming with c [sierra college]',
      'csci 39: computer architecture & assembly language [sierra college]',
      'mech 25: computing for robotics & automation [sierra college]',
      'mech 10: fundamentals of electronics [sierra college]',
      'mech 1: the science of electronics [sierra college]',
    ],
  },
]
