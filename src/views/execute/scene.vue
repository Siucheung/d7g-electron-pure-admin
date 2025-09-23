<script setup lang="ts">
defineOptions({
  name: "EXECUTESCENE"
});

import { ref } from "vue";

const sceneList = ref([
  {
    id: 1,
    name: "生产环境",
    description: "生产环境配置"
  },
  {
    id: 2,
    name: "测试环境",
    description: "测试环境配置"
  }
]);
</script>

<template>
  <div class="scene-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>执行场景</span>
          <el-button type="primary">新增场景</el-button>
        </div>
      </template>

      <el-table :data="sceneList" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="场景名称" />
        <el-table-column prop="description" label="描述" />
        <el-table-column label="操作" width="200">
          <template #default="">
            <el-button size="small" type="primary">配置</el-button>
            <el-button size="small">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<style scoped>
.scene-container {
  padding: 20px;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
