import { generateFilePath } from '@nextcloud/router'

// @nextcloud/webpack-vue-config hardcodes the publicPath to /apps/<id>/js/,
// which is wrong for apps installed under custom_apps/ (ours). Resolve it at
// runtime so lazily-loaded chunks (e.g. the FilePicker dialog) are fetched
// from wherever this app actually lives.
// eslint-disable-next-line camelcase, no-undef
__webpack_public_path__ = generateFilePath('nc_ytdlp', 'js', '')

import { createApp } from 'vue'
import { translate as t, translatePlural as n } from '@nextcloud/l10n'
import App from './App.vue'

const app = createApp(App)

// Make translation helpers available in all component templates and methods
app.config.globalProperties.t = t
app.config.globalProperties.n = n

app.mount('#nc-ytdlp-app')
