import { DefaultTheme, defineConfig } from 'vitepress'

function sidebarDocs(): DefaultTheme.SidebarItem[] {
  return [
    {
      text: 'Selamat Datang',
      link: '/docs/',
      collapsed: false,
    },
    {
      text: 'Perintah Bot',
      link: '/docs/perintah/',
      collapsed: false,
      items: [
        {
          text: 'Showtimes',
          collapsed: false,
          items: [
            { text: 'Introduksi', link: '/docs/perintah/showtimes/' },
            { text: 'Pengunjung', link: '/docs/perintah/showtimes/user' },
            { text: 'Staf', link: '/docs/perintah/showtimes/staff' },
            { text: 'Administrasi', link: '/docs/perintah/showtimes/admin' },
            { text: 'Alias', link: '/docs/perintah/showtimes/alias' },
            { text: 'Kolaborasi', link: '/docs/perintah/showtimes/kolaborasi' },
            { text: 'FansubDB', link: '/docs/perintah/showtimes/fansubdb' },
          ]
        },
        { text: 'FansubRSS', link: '/docs/perintah/fansubrss' },
        { text: 'Anime, Manga, dan VN', link: '/docs/perintah/anime' },
        { text: 'Kamus dan Translasi', link: '/docs/perintah/kamus' },
        { text: 'Pemutar Musik', link: '/docs/perintah/musik/' },
        { text: 'Game', link: '/docs/perintah/game' },
        { text: 'Alat Bantu', link: '/docs/perintah/alat' },
        { text: 'Hiburan', link: '/docs/perintah/hiburan' },
        { text: 'Voting dan Giveaway', link: '/docs/perintah/vote' },
        { text: 'Informasi dan Bahasa', link: '/docs/perintah/bot' },
      ]
    },
    {
      text: 'Integrasi',
      collapsed: false,
      items: [
        {
          text: 'naoTimes WebUI',
          link: '/docs/integrasi/naotimesui',
        },
        {
          text: 'Status Proyek di Website',
          link: '/docs/integrasi/website',
        }
      ]
    },
    {
      text: 'Referensi',
      collapsed: false,
      items: [
        {
          text: 'Time String Format',
          link: '/docs/referensi/timestring',
        }
      ]
    },
    {
      text: 'Self-Hosting',
      collapsed: false,
      items: [
        {
          text: 'Introduksi',
          link: '/docs/selfhost/',
        },
        {
          text: 'Preparasi',
          link: '/docs/selfhost/prepare',
        },
        {
          text: 'Setup Bot',
          link: '/docs/selfhost/setup',
        }
      ]
    },
    {
      text: 'Kredit',
      link: '/docs/credits',
      collapsed: false,
    },
    {
      text: 'Perubahan',
      link: '/docs/changelog',
      collapsed: false,
    }
  ]
}

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "naoTimes",
  description: "Bot berbahasa Indonesia untuk membantu tracking garapan fansubber",
  lastUpdated: true,
  metaChunk: true,
  cleanUrls: true,

  sitemap: {
    hostname: 'https://naoti.me',
  },

  head: [
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/assets/img/favicon-32.png' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/assets/img/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#fd8455' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: 'en' }],
    ['meta', { property: 'og:title', content: 'naoTimes' }],
    ['meta', { property: 'og:site_name', content: 'naoTimes' }],
    ['meta', { property: 'og:image', content: 'https://naoti.me/assets/img/nt256.png' }],
    ['meta', { property: 'og:url', content: 'https://naoti.me/' }],
    ['script', { src: 'https://tr.n4o.xyz/js/37a79777T080eR4f52A99e2Ica9619a85a5d.js', async: '', defer: '', 'data-domain': 'naoti.me', 'data-api': 'https://tr.n4o.xyz/magic/18c5dcddMc036A4d1dGb785Iaa2e310238c9' }]
  ],

  themeConfig: {
    logo: {
      light: '/assets/img/logo.svg',
      dark: '/assets/img/logo-dark.svg',
    },

    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Invite', link: '/invite', activeMatch: '/invite/' },
      { text: 'Dokumentasi', link: '/docs', activeMatch: '^/docs/' },
      { text: 'Blog', link: '/blog', activeMatch: '^/blog' },
      {
        text: 'Tentang',
        items: [
          {
            text: 'Tentang Kami',
            link: '/tentang',
          },
          {
            text: 'Kebijakan Privasi',
            link: '/privasi',
          },
          {
            text: 'Syarat dan Ketentuan',
            link: '/terms',
          },
          {
            text: 'Kontak',
            link: '/kontak',
          },
          {
            text: 'Brand',
            link: '/brand',
          },
          {
            text: 'Donasi',
            link: '/donasi',
            noIcon: true,
          },
          {
            text: 'Status',
            link: 'https://status.n4o.xyz',
            rel: 'noopener noreferrer',
            target: '_blank',
          }
        ]
      },
    ],

    sidebar: {
      '/docs/': sidebarDocs(),
      '/blog/': { base: '/blog/', items: [] },
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/naoTimesdev', ariaLabel: 'GitHub' },
      { icon: 'discord', link: 'https://discord.gg/7KyYecn', ariaLabel: 'Discord' },
      // { icon: 'donate', link: '/donasi', ariaLabel: 'Donasi' }
    ],

    footer: {
      message: 'Dibuat dengan ❤️ oleh tim naoTimes',
      copyright: 'Kopikanan © 2021-present tim naoTimes',
    }
  },

  srcExclude: [
    '**/node_modules/**',
    '**/.git/**',
    '**/.vitepress/**',
    '**/.github/**',
    '**/website/**',

    // Custom made one
    '**/privacy/**',
    '**/terms/**',
    'README.md',
  ],
})
