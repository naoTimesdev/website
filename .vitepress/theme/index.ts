// https://vitepress.dev/guide/custom-theme
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import Invite from './Invite.vue';
import FSDBLanding from './FSDBLanding.vue';
import LogoBanner from './components/LogoBanner.vue';
import './style.css'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app, router, siteData }) {
    app.component('invite', Invite);
    app.component('fsdb-landing', FSDBLanding);
    app.component('logo-banner', LogoBanner);
  }
} satisfies Theme
