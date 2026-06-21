<template>
  <div class="classbanging">
    <h3>class绑定</h3>
    <p class="myclass">asa</p>
    <h5>动态绑定对象实例</h5>
    <!-- 使用 :class 绑定对象 -->
    <p :class="{ active: isActive, 'text-danger': hasError }">class绑定样式1</p>
    <!-- 绑定 data 中的 classobject 对象 -->
    <div :class="classobject">class绑定样式2</div>
    <h5>绑定数组实例</h5>
    <!-- 绑定数组 -->
    <p :class="[arrActive, arrHasError]">class绑定样式3</p>
    <!-- 三元表达式 -->
    <p :class="[isActive ? 'active' : '']">class绑定样式4</p>
    <!--- 数组和对象一起使用嵌套中，只能是数组嵌套对象，对象嵌套数组无效 --->
    <!-- 数组内嵌套对象 -->
    <p :class="[isActive ? 'active' : '', { 'text-danger': hasError }]">class绑定5</p>
  </div>
</template>

<script>
export default {
  name: "Classbanging",  // 原为 "12classbanging"，数字开头不规范，已修正
  data() {
    return {
      myclass: "demo",
      isActive: true,
      hasError: true,     // 原重复定义，保留一个 true
      classobject: {
        active: true,
        "text-danger": true,
      },
      arrActive: "active",
      arrHasError: "text-danger",
    };
  },
};
</script>

<style scoped>
.classbanging {
  color: #1e1e1e;
}
.active {
  font-size: 35px;
}
.text-danger {
  color: #1e1e1e;
}
</style>