export const sections = {
  notes: {
    title: 'Note',
    description: '值得留下的概念、Insight 与 Method。',
  },
  blog: {
    title: 'Blog',
    description: '实验、实践，以及尚在形成中的想法。',
  },
  papers: {
    title: 'Paper',
    description: '论文阅读与思考。',
  },
} as const;

export const navigation = [
  { title: 'Note', href: '/notes/' },
  { title: 'Blog', href: '/blog/' },
  { title: 'Paper', href: '/papers/' },
  { title: 'About', href: '/about/' },
] as const;
