<template>
  <div class="material-container">
    <div class="head">物料区</div>
    <div class="">
      <Draggable
        :list="list"
        :group="{ name: 'g1', pull: 'clone', put: false }"
        :clone="clone"
        item-key="id"
        ghost-class="ghost-class"
        :move="move"
      >
        <template #item="{ element }">
          <div class="list-group-item">
            {{ element.name }}
          </div>
        </template>
      </Draggable>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import Draggable from "vuedraggable";
import cloneDeep from "lodash-es/cloneDeep";
const list = ref([
  { name: "输入框", type: "input" },
  { name: "文本", type: "text" },
  { name: "多列", type: "column", tasks: [] },
]);

const clone = (e) => {
  return cloneDeep({ ...e, id: Symbol() });
};

const move = (e) => {
  const eType = e.draggedContext.element.type;

  // 多列不能拖拽进入多列
  if (eType === "column" && e.to.className.includes("column-item")) {
    return false;
  }

  // 多列不能拖拽超过三个
  if (
    e.to.className.includes("column-item") &&
    e.relatedContext.list.length >= 3
  ) {
    return false;
  }

  return true;
};
</script>

<style scoped lang="less">
.material-container {
  width: 200px;
  border-right: 1px solid #000;
  .head {
    height: 40px;
    line-height: 40px;
    border-bottom: 1px solid #000;
  }

  .list-group-item {
    height: 40px;
    line-height: 40px;
    border: 1px solid #000;
  }

  .ghost-class {
    border: 1px solid #000;
  }
}
</style>
