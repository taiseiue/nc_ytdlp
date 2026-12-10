import { createApp } from 'vue'
import { translate as t, translatePlural as n } from '@nextcloud/l10n'
import App from './App.vue'

const app = createApp(App)

// Make translation helpers available in all component templates and methods
app.config.globalProperties.t = t
app.config.globalProperties.n = n

app.mount('#nc-ytdlp-app')
