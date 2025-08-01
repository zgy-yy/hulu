import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { getPlate } from './api/apis';


createApp(App).mount('#app')

getPlate();