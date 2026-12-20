import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/',
  title: 'Linkest Foundation',
  description: 'An entity-less, non-profit open-source foundation for creators and secure infrastructure.',
  lang: 'en-US',
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#0b1020' }],
    ['meta', { property: 'og:title', content: 'Linkest Foundation Docs' }],
    ['meta', { property: 'og:description', content: 'Governance, licensing, security policies, and project onboarding.' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:url', content: 'https://docs.linkest.org/' }]
  ],
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Linkest Docs',
    nav: [
      { text: 'Join', link: '/join/' },
      { text: 'Governance', link: '/governance/' },
      { text: 'Security', link: '/security/' },
      { text: 'Projects', link: '/projects/' },
      { text: 'Licensing', link: '/licensing/' },
      { text: 'Awards', link: '/awards/' },
      { text: 'Large Projects', link: '/large-projects/requirements' },
      { text: 'Sponsor', link: '/sponsor/' },
      { text: 'Privacy', link: '/privacy/' }
    ],
    sidebar: {
      '/join/': [
        {
          text: 'Join',
          items: [
            { text: 'Onboarding', link: '/join/' },
            { text: 'Eligibility Criteria', link: '/join/eligibility' }
          ]
        }
      ],
      '/cla/': [
        {
          text: 'Legal',
          items: [{ text: 'Contributor License Agreement', link: '/cla/' }]
        }
      ],
      '/security/': [
        {
          text: 'Security',
          items: [
            { text: 'Overview', link: '/security/' },
            { text: 'Vulnerability Disclosure Policy', link: '/security/vdp' },
            { text: 'End-of-Life Policy', link: '/security/eol' },
            { text: 'LSA / GHSA / CVE Numbering', link: '/security/numbering' },
            { text: 'Reporting a Vulnerability', link: '/security/reporting' }
          ]
        }
      ],
      '/projects/': [
        {
          text: 'Projects',
          items: [
            { text: 'Directory', link: '/projects/' },
            { text: 'Archived Projects', link: '/projects/archive' }
          ]
        }
      ],
      '/official/': [
        {
          text: 'Official',
          items: [{ text: 'Repositories & Sites', link: '/official/repositories' }]
        }
      ],
      '/brand/': [
        {
          text: 'Brand',
          items: [
            { text: 'Trademark & Brand', link: '/brand/' },
            { text: 'Bread Fish', link: '/brand/bread-fish' }
          ]
        }
      ],
      '/licensing/': [
        {
          text: 'Licensing',
          items: [{ text: 'Recommended Licenses', link: '/licensing/' }]
        }
      ],
      '/awards/': [
        {
          text: 'Awards',
          items: [
            { text: 'Linked Star & Stardust', link: '/awards/' },
            { text: 'Stardust Award', link: '/awards/stardust' }
          ]
        }
      ],
      '/large-projects/': [
        {
          text: 'Large Projects',
          items: [{ text: 'Requirements', link: '/large-projects/requirements' }]
        }
      ],
      '/governance/': [
        {
          text: 'Governance',
          items: [{ text: 'Overview', link: '/governance/' }]
        }
      ],
      '/community/': [
        {
          text: 'Community',
          items: [{ text: 'Code of Conduct', link: '/community/code-of-conduct' }]
        }
      ],
      '/privacy/': [
        {
          text: 'Legal',
          items: [{ text: 'Privacy Policy', link: '/privacy/' }]
        }
      ],
      '/sponsor/': [
        {
          text: 'Sponsor',
          items: [{ text: 'Sponsorship', link: '/sponsor/' }]
        }
      ]
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/Linkest-FDT' }
    ],
    footer: {
      message: 'Released under the Linkest Foundation Governance Framework.',
      copyright: '© 2026 Linkest Foundation and its affiliated organizations.'
    },
    editLink: {
      pattern: 'https://github.com/Linkest-FDT/docs/edit/main/:path',
      text: 'Edit this page on GitHub'
    }
  }
})
