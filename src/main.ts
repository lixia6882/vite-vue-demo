import './assets/main.css';
// import * as echarts from "echarts"

import { createApp } from 'vue';
import { createPinia } from 'pinia';

//引入elementplus
import Elementplus from 'element-plus';
import 'element-plus/dist/index.css';

import App from './App.vue';
import router from './router';

// console.log("echarts")
const app = createApp(App);

app.use(createPinia());
app.use(router);
app.use(Elementplus);

app.mount('#app');
