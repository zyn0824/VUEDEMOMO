// router.js
import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/home.vue';   // 注意：组件名首字母大写（Home），路径正确
import New from '../views/new.vue';    // 注意：组件名首字母大写（New），路径正确
const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
  },
  {
    path: '/',
    name: 'new',
    component: New,
  }
  // 你可以在这里添加更多路由
];

const router = createRouter({
    history: createWebHistory(),   // 使用 HTML5 模式
    routes,
});

export default router;