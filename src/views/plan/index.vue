<script setup lang="ts">
defineOptions({
  name: "PLANKEY"
});

import { ref } from "vue";

const planList = ref([
  {
    id: 1,
    title: "测试计划1",
    status: "进行中",
    progress: 60
  },
  {
    id: 2,
    title: "测试计划2",
    status: "已完成",
    progress: 100
  }
]);
</script>

<template>
  <div class="plan-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>计划管理</span>
          <el-button type="primary">新增计划</el-button>
        </div>
      </template>

      <el-table :data="planList" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="title" label="计划标题" />
        <el-table-column prop="status" label="状态" width="100" />
        <el-table-column label="进度" width="200">
          <template #default="scope">
            <el-progress :percentage="scope.row.progress" />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200">
          <template #default="">
            <el-button size="small" type="primary">查看</el-button>
            <el-button size="small">编辑</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<style scoped>
.plan-container {
  padding: 20px;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
