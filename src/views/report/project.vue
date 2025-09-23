<script setup lang="ts">
defineOptions({
  name: "PROJECT"
});

import { ref } from "vue";

const projectList = ref([
  {
    id: 1,
    name: "项目A",
    progress: 75,
    status: "进行中"
  },
  {
    id: 2,
    name: "项目B",
    progress: 100,
    status: "已完成"
  }
]);
</script>

<template>
  <div class="project-report-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>项目报表</span>
        </div>
      </template>

      <el-table :data="projectList" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="项目名称" />
        <el-table-column prop="status" label="状态" />
        <el-table-column label="进度" width="200">
          <template #default="scope">
            <el-progress :percentage="scope.row.progress" />
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200">
          <template #default="">
            <el-button size="small" type="primary">详情</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<style scoped>
.project-report-container {
  padding: 20px;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
