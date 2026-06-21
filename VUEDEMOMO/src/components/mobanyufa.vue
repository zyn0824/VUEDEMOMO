<template>
  <div class="mobanyufa">
    <h3>模板语法</h3>
    <p>{{ msg }}</p>
    <p>{{ asd }}</p>
    <div>{{ number + 2 }}</div>
    <p>{{ ok ? "syxy" : "sbxy" }}</p>
    <div>{{ rawHtml }}</div>
    <div v-html="rawHtml"></div>
    <hr />
  </div>
</template>

<script>
export default {
  name: "Mobanyufa",
  data() {
    return {
      msg: "hello 55555544445555",
      asd: "assssssss",
      number: 50,
      ok: false,
      rawHtml: '<span style="color: red;">this is rawHtml</span>',
    };
  },
};
</script>

<style scoped>
.mobanyufa {
  color: green;
}
</style>s