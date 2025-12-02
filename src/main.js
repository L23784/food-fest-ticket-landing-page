import { createApp } from '../food-fest-ticket-landing-page/node_modules/vue/dist/vue'
import { createPinia } from '../food-fest-ticket-landing-page/node_modules/pinia/dist/pinia'
import App from './App.vue'

const app = createApp(App)

app.use(createPinia())

app.mount('#app')
