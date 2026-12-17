import { createApp } from 'vue'

import App from './App.vue'
import router from './router'
import { reveal } from './directives/reveal'

// 样式：令牌 → reset → 基础排版 → Element Plus 主题覆盖
import './styles/tokens.css'
import './styles/reset.css'
import './styles/base.css'
import './styles/element.css'

const app = createApp(App)

app.use(router)
app.directive('reveal', reveal)

app.mount('#app')
