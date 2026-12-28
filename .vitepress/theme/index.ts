// https://vitepress.dev/guide/custom-theme
import { h } from 'vue'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import Invite from './Invite.vue';
import FSDBLanding from './FSDBLanding.vue';
import MigrationNotice from './components/MigrationNotice.vue';
import ShowtimesBanner from './components/ShowtimesBanner.vue';
import './style.css'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout: () => {
    return h(DefaultTheme.Layout, null, {
      // https://vitepress.dev/guide/extending-default-theme#layout-slots
      'home-hero-before': () => h(MigrationNotice),
      'doc-before': () => h(MigrationNotice),
    })
  },
  enhanceApp({ app, router, siteData }) {
    app.component('invite', Invite);
    app.component('fsdb-landing', FSDBLanding);
    app.component('showtimes-banner', ShowtimesBanner);
  }
} satisfies Theme
