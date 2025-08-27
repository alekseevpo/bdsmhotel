import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'
import './style.css'

console.log('🚀 main.js загружается...')

const app = createApp(App)

console.log('🚀 Vue приложение создано')

// Глобальная обработка ошибок Vue
app.config.errorHandler = (err, vm, info) => {
  console.error('Vue Error:', err)
  console.error('Component:', vm)
  console.error('Info:', info)
}

// Глобальная обработка предупреждений
app.config.warnHandler = (msg, vm, trace) => {
  console.warn('Vue Warning:', msg)
  console.warn('Component:', vm)
  console.warn('Trace:', trace)
}

app.use(createPinia())
app.use(router)

console.log('🚀 Vue приложение создано')

app.mount('#app')

console.log('🚀 Vue приложение смонтировано в #app')
