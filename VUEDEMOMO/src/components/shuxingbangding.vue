<template>
  <div class="shuxingbangding">
    <h3>属性动态绑定</h3>
    <p :id="dynamicId" :class="dynamicClass" :title="titleText" :aaa="customAttr">
      测试测试
    </p>
    <button :disabled="isButtonDisabled">button</button>
    <div v-bind="objectOfAttrs">阿萨德</div>
    <hr />
  </div>
</template>

<script>
export default {
  name: "Shuxingbangding",
  data() {
    return {
      dynamicId: "id1",
      dynamicClass: "class1",
      titleText: "标题111",
      customAttr: null,
      isButtonDisabled: false,
      objectOfAttrs: {
        class: "id2",   // 注意：这里的 class 会覆盖上面的 dynamicClass 吗？实际会合并，但优先取 v-bind 的对象属性
        id: "class1",
      },
    };
  },
};
</script>

<style scoped>
.shuxingbangding {
  color: yellow;
}
.class1 {
  color: red;
}
.id2 {
  color: blue;
}
</style>