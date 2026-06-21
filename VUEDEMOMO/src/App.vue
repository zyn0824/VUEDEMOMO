<template>
  <div class="app-container">
    <!-- 原来的内容，比如 <BackgroundEffect /> 或其他组件 -->
    <BackgroundEffect />
    <router-view></router-view>
    <!-- 其他页面内容 -->
  </div>
</template>

<script>
import BackgroundEffect from "./components/BackgroundEffect.vue";

export default {
  name: "App",
  components: {
    BackgroundEffect,
  },
};
</script>

<!-- 全局样式（不要加 scoped） -->
<style>
/* 你提供的全部 CSS 复制到这里 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background-color: #000;
  color: #fff;
  font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI',
    Roboto, 'Helvetica Neue', Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.app-container {
  position: relative;
  min-height: 100vh;
  width: 100%;
  overflow-x: hidden;
  background-color: #000;
}
</style>

<!-- 如果需要组件私有样式，再加一个带 scoped 的 style 块 -->