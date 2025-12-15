<template>
  <div class="layout-engine-container">
    <MaterialList />
    <MaterialConf />
  </div>
</template>

<script setup lang="ts">
import MaterialConf from "./MaterialConf.vue";
import MaterialList from "./MaterialList.vue";
</script>

<style scoped>
.layout-engine-container {
  display: flex;
  border: 1px solid #000;
  margin: 24px;
  width: 1160px;
  min-height: calc(100vh - 160px);
}
</style>
