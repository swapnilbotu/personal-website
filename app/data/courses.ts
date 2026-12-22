export type Semester = { term: string; courses: string[] }

// Keep completed and current courses separate; do not present planned courses as completed.
export const courses: Semester[] = [
  {
    term: 'fall 2026',
    courses: [
      'DEMOG 110: Introduction to Population Analysis (3)',
      'DUTCH 171AC: From New Amsterdam to New York: Race, Culture, and Identity in New Netherland (4)',
      'CDSS 198: Directed Group Studies for Advanced Undergraduates (1)',
      'CS 47A: Completion of Work in Computer Science 61A (1)',
      'DATA 198: DSS Decal (2)',
      'MATH 56: Linear Algebra (Geometric) (4)',
      'CS 47B: Completion of Work in Computer Science 61B (1)',
      'DATA 197: Field Studies in Data Science (Internship Class) (1)',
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
