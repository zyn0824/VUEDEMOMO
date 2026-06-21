import { createApp } from 'vue';
import './style.css';
import App from './App.vue';
import router from './router/router';

const app = createApp(App);

app.use(router);      // 安装路由
app.mount('#app');    // 挂载应用