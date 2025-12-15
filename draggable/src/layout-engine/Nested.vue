<template>
  <Draggable
    :list="list"
    group="g1"
    item-key="id"
    ghost-class="ghost-class"
    :move="move"
  >
    <template #item="{ element }">
      <div v-if="element.type === 'input'" class="list-group-item input">
        <span>{{ element.name }}: </span><input type="text" />
      </div>
      <div
        v-else-if="element.type === 'column' && element.tasks && level < 2"
        :class="`${element.type}`"
      >
        <Nested :list="element.tasks" :level="level + 1" class="column-item" />
      </div>
      <div v-else class="list-group-item">
        {{ element.name }}
      </div>
    </template>
  </Draggable>
</template>

<script setup lang="ts">
import Draggable from "vuedraggable";
const props = defineProps({
  list: {
    type: Array,
    default: () => [],
  },
  level: {
    type: Number,
    default: 0,
  },
});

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
.list-group-item {
  display: flex;
  padding: 16px;
  border: 1px solid #000;
}
.column {
  width: 100%;
  display: flex;
  .column-item {
    flex: 1;
    border: 1px solid #000;
    min-height: 56px;
    display: flex;
    & > div {
      flex: 1;
    }
  }
}
.input {
  display: flex;

  & > span {
    flex-shrink: 0;
  }
}
</style>
