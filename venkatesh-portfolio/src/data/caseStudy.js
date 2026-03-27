export const navItems = [
  { label: 'Overview', href: '#overview' },
  { label: 'Research', href: '#research' },
  { label: 'Journey', href: '#journey' },
  { label: 'UI', href: '#ui-design' },
  { label: 'Outcome', href: '#outcome' },
]

export const overviewItems = [
  { label: 'Role', value: 'Lead Product Designer, Frontend Engineer' },
  { label: 'Duration', value: '12 weeks, Jan 2026 to Mar 2026' },
  { label: 'Tools', value: 'Figma, FigJam, React, Tailwind CSS, Maze, Notion' },
  { label: 'Team', value: '1 PM, 1 researcher, 2 engineers, 1 QA' },
]

export const painPoints = [
  'Users abandoned the application flow when tuition comparison took more than three screens.',
  'Students could not confidently compare scholarships, living costs, and visa timelines in one place.',
  'Counselors spent hours answering repeat questions because the product lacked clear progress cues.',
]

export const insights = [
  {
    title: 'Confidence beats speed',
    description:
      'Students were willing to spend more time if the interface made tradeoffs and next steps explicit.',
  },
  {
    title: 'Decision fatigue shows early',
    description:
      'Most confusion happened before users reached the form. The first impression needed to organize complexity fast.',
  },
  {
    title: 'Counselor trust matters',
    description:
      'Human support remained part of the journey, so the UI had to feel collaborative rather than fully automated.',
  },
]

export const quotes = [
  '"I kept screenshots in my gallery because I was scared I would lose the options I liked."',
  '"I need to know what changes if I choose a cheaper city, not just the fees."',
]

export const persona = {
  name: 'Aarav Menon',
  title: 'Final-year engineering student',
  goals: [
    'Find a study-abroad option that matches budget and career goals',
    'Compare universities without juggling multiple spreadsheets',
    'Feel prepared before speaking to a counselor',
  ],
  frustrations: [
    'Too many disconnected websites and calculators',
    'Hard to understand hidden costs and deadlines',
    'Generic advice that does not fit his profile',
  ],
}

export const journeySteps = [
  {
    step: 'Discover',
    summary: 'A social ad and referral bring users into the landing experience.',
  },
  {
    step: 'Compare',
    summary: 'Users shortlist programs with fee, city, and scholarship filters.',
  },
  {
    step: 'Plan',
    summary: 'A guided checklist translates choices into a concrete action plan.',
  },
  {
    step: 'Connect',
    summary: 'Users book a session with all context already captured in the system.',
  },
]

export const ideationCards = [
  {
    title: 'Low-fidelity wireframes',
    description:
      'We tested three navigation models before locking the information architecture into a narrative flow.',
  },
  {
    title: 'Task-driven sketches',
    description:
      'Paper sketches focused on comparison density, trust signals, and how to surface costs without overwhelming the page.',
  },
]

export const uiScreens = [
  {
    title: 'Desktop comparison hub',
    description:
      'A 12-column layout balances tuition data, scholarship badges, and side-by-side decision cards.',
  },
  {
    title: 'Mobile action path',
    description:
      'The mobile view prioritizes one decision at a time with sticky progress and clear next actions.',
  },
]

export const designTokens = {
  colors: [
    { name: 'Ink', value: '#0D121F' },
    { name: 'Accent', value: '#C46A2D' },
    { name: 'Surface', value: '#F8F6F2' },
    { name: 'Panel', value: '#FFFDFC' },
    { name: 'Mint', value: '#DDEBE5' },
  ],
  type: [
    { name: 'H1', value: '72 / 0.92 / 600' },
    { name: 'H2', value: '48 / 1.0 / 600' },
    { name: 'Body', value: '18 / 1.7 / 400' },
    { name: 'Caption', value: '14 / 1.5 / 500' },
  ],
  buttons: ['Primary CTA', 'Secondary ghost', 'Text link with arrow'],
}

export const testingFeedback = [
  'Users loved the comparison cards but wanted clearer wording around scholarship eligibility.',
  'The first prototype hid timeline info too deep, so we moved it into the overview strip.',
  'A persistent counselor CTA improved task completion without interrupting self-serve exploration.',
]

export const outcomes = [
  { label: 'Completion rate', before: '38%', after: '67%' },
  { label: 'Time to shortlist', before: '17 min', after: '9 min' },
  { label: 'Counselor prep quality', before: 'Low', after: 'High' },
]

export const learnings = [
  'Structured storytelling helped users understand a complex service faster than dashboard-style layouts.',
  'Breaking choices into guided blocks worked better than showing every decision point at once.',
  'The next iteration should validate how the experience performs for parents and sponsors, not only students.',
]
