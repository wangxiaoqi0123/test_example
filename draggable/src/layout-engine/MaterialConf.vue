<template>
  <div class="content-conf-container">
    <div class="head">内容配置</div>
    <div class="body">
      <Nested :list="list" class="material-container" />
    </div>
  </div>
  <div class="data-show">{{ list }}</div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import Nested from "./Nested.vue";

const list = ref([]);
</script>

<style scoped lang="less">
.content-conf-container {
  flex: 1;
  .head {
    height: 40px;
    line-height: 40px;
    border-bottom: 1px solid #000;
  }
  .body {
    width: 100%;
    height: 100%;
    & > div {
      width: 100%;
      height: 100%;
    }
  }
  .ghost-class {
    border: 1px solid #000;
  }
}
.data-show {
  border-left: 1px solid #000;
  width: 200px;
  flex-shrink: 0;
}
</style>
