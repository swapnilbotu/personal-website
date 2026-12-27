export type Project = {
  title: string
  id?: string
  href?: string
  category: string
  description: string
  links?: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    title: 'CADSwarm',
    href: 'https://cadswarm.design',
    category: 'ai / engineering',
    description: 'CAD platform for humans & ai agents to collaboratively design, simulate and optimize 3D models.',
    links: [{ label: 'code', href: 'https://github.com/CADSwarm/cadswarm' }, { label: 'site', href: 'https://cadswarm.design' }],
  },
  {
    title: 'CareerMatch',
    href: 'https://github.com/swapnilbotu/CareerMatch',
    category: 'ai / product',
    description: 'career exploration platform used by 1500+ high school students in sacramento. built a career recommendation system, AI chatbot, and real-world opportunity matching with tailored guidance.',
    links: [{ label: 'code', href: 'https://github.com/swapnilbotu/CareerMatch' }, { label: 'site', href: 'https://careermatch.vercel.app' }],
  },
  {
    title: 'WorldKnower',
    href: 'https://worldknower.swapnilbotu.com',
    category: 'machine learning / computer vision',
    description: '([geoguessr](https://www.geoguessr.com) bot) cnn-based image geolocation system trained on 40k images across 40 top countries.',
    links: [{ label: 'code', href: 'https://github.com/TechBroMoho/WorldKnower' }, { label: 'site', href: 'https://worldknower.swapnilbotu.com' }],
  },
  {
    title: 'UC Berkeley Meal Planner',
    id: 'berkeley-meal-planner',
    href: 'https://github.com/swapnilbotu/berkeley-meal-planner',
    category: 'automation / product',
    description: 'automated meal planner analyzing ~300 daily berkeley meal-swipe options against macros and dietary preferences; syncs recommendations to google tasks.',
    links: [{ label: 'code', href: 'https://github.com/swapnilbotu/berkeley-meal-planner' }, { label: 'linkedin', href: 'https://lnkd.in/p/g9dWtjtu' }],
  },
  {
    title: 'Self-Driving RC Car',
    id: 'self-driving-rc-car',
    category: 'robotics / computer vision',
    description: 'built autonomous rc car using arduino, lidar, and opencv with canny edge detection and the hough transform: enabling lane keeping, obstacle avoidance, steering, and speed control.',
  },
]
