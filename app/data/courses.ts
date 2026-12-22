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
      '[cisd 351](https://flc.losrios.edu/academics/programs-majors/computer-information-science?tab=3#:~:text=CISD%20351%20Data%20Science%20Foundations): data science foundations (uc berkeley data 8 equivalent) [folsom lake college]',
      '[cisd 412](https://flc.losrios.edu/academics/programs-majors/artificial-intelligence?tab=3#:~:text=AI%20314%20Computer%20Vision%20I): computer vision [folsom lake college]',
      '[ai 312](https://flc.losrios.edu/academics/programs-majors/artificial-intelligence?tab=3#:~:text=AI%20312%20Natural%20Language%20Processing%20I): natural language processing i [folsom lake college]',
      '[cisd 300](https://flc.losrios.edu/academics/programs-majors/artificial-intelligence?tab=3#:~:text=AI%20300%20Introduction%20to%20Artificial%20Intelligence%20and%20Machine%20Learning): intro to ai & data science [folsom lake college]',
      '[csci 26](https://catalog.sierracollege.edu/courses/csci/#:~:text=CSCI%200026.%20Discrete%20Structures%20for%20Computer%20Science): discrete structures [sierra college]',
      '[csci 66](https://catalog.sierracollege.edu/courses/csci/#:~:text=CSCI%200066.%20Object%2DOriented%20Programming%20Using%20C%2B%2B): oop using c++ [sierra college]',
      '[csci 46](https://catalog.sierracollege.edu/courses/csci/#:~:text=CSCI%200046.%20System%20Programming%20with%20C): system programming with c [sierra college]',
      '[csci 39](https://catalog.sierracollege.edu/courses/csci/#:~:text=CSCI%200039.%20Introduction%20to%20Computer%20Architecture%20and%20Assembly%20Language): computer architecture & assembly language [sierra college]',
      '[mech 25](https://catalog.sierracollege.edu/courses/mech/#:~:text=MECH%200025.%20Computers%20for%20Robotics%20and%20Automation): computing for robotics & automation [sierra college]',
      '[mech 10](https://catalog.sierracollege.edu/courses/mech/#:~:text=MECH%200010.%20Fundamentals%20of%20Electronics): fundamentals of electronics [sierra college]',
      '[mech 1](https://catalog.sierracollege.edu/courses/mech/#:~:text=MECH%200001.%20The%20Science%20of%20Electronics): the science of electronics [sierra college]',
    ],
  },
]
