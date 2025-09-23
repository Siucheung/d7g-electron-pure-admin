<script setup lang="ts">
defineOptions({
  name: "EXECUTEKEY"
});

import { ref } from "vue";

const executeList = ref([
  {
    id: 1,
    title: "执行任务1",
    status: "运行中",
    executor: "张三"
  },
  {
    id: 2,
    title: "执行任务2",
    status: "已完成",
    executor: "李四"
  }
]);
</script>

<template>
  <div class="execute-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>执行管理</span>
          <el-button type="primary">新增执行</el-button>
        </div>
      </template>

      <el-table :data="executeList" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="title" label="执行任务" />
        <el-table-column prop="executor" label="执行人" />
        <el-table-column prop="status" label="状态" />
        <el-table-column label="操作" width="200">
          <template #default="">
            <el-button size="small" type="primary">执行</el-button>
            <el-button size="small">详情</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<style scoped>
.execute-container {
  padding: 20px;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
