import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import BackgroundDecor from './components/BackgroundDecor.vue'
import HeroTerminal from './components/HeroTerminal.vue'
import HomeFeatures from './components/HomeFeatures.vue'
import HomeShowcase from './components/HomeShowcase.vue'
import HomeClose from './components/HomeClose.vue'
import ShareBox from './components/ShareBox.vue'
import TrialCmd from './components/TrialCmd.vue'
import QuickStart from './components/QuickStart.vue'
import TrustStrip from './components/TrustStrip.vue'
import ProOffer from './components/ProOffer.vue'
import DemoVideo from './components/DemoVideo.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ProOffer', ProOffer)
    app.component('DemoVideo', DemoVideo)
    app.component('ShareBox', ShareBox)
    app.component('TrialCmd', TrialCmd)
  },
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'layout-top': () => h(BackgroundDecor),
      'home-hero-image': () => h(HeroTerminal),
      'home-hero-after': () => h(TrustStrip),
      'home-features-before': () => [h(HomeFeatures), h(HomeShowcase)],
      'home-features-after': () => [h(QuickStart), h(HomeClose)],
    })
  },
} satisfies Theme
