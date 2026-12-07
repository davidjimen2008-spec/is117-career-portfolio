import { defineConfig } from 'vitepress'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  title: 'David Jimenez | Portfolio',
  description: 'Project stories, design decisions, and source-linked evidence from David Jimenez, an NJIT Enterprise AI student.',
  base: '/is117-career-portfolio/',
  appearance: 'force-dark',
  cleanUrls: true,
  themeConfig: {
    siteTitle: 'David Jimenez',
    logo: undefined,
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Projects', link: '/portfolio/layout-a', activeMatch: '^/portfolio/layout-[ab]$' },
      { text: 'Résumé', link: '/portfolio/resume' },
      { text: 'Career research', link: '/research/roles' },
      { text: 'Review history', link: '/review/log' }
    ],
    sidebar: [
      { text: 'Portfolio', items: [
        { text: 'Featured projects', link: '/portfolio/layout-a' },
        { text: 'Résumé', link: '/portfolio/resume' },
        { text: 'Build comparison', link: '/portfolio/build' },
        { text: 'Improve review', link: '/portfolio/improve' }
      ] },
      { text: 'Career research', items: [
        { text: 'Employer role cards', link: '/research/roles' },
        { text: 'Role comparison', link: '/research/comparison' }
      ] },
      { text: 'Build with evidence', items: [
        { text: 'Portfolio roadmap', link: '/portfolio/plan' },
        { text: 'Review & decisions', link: '/review/log' }
      ] }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/davidjimen2008-spec' },
      { icon: 'linkedin', link: 'https://www.linkedin.com/in/david-jimenez-1674173b7' }
    ],
    footer: {
      message: 'IS117-005 · Project work, source-linked evidence, and transparent status',
      copyright: 'Career information changes. Verify requirements on original employer sites.'
    },
    search: { provider: 'local' }
  },
  vite: { resolve: { alias: [{ find: '@', replacement: fileURLToPath(new URL('../', import.meta.url)) }] } }
})
