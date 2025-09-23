<script setup lang="ts">
defineOptions({
  name: "PROJECTKEY"
});

import { ref } from "vue";

const projectList = ref([
  {
    id: 1,
    name: "项目需求A",
    manager: "张三",
    status: "进行中"
  },
  {
    id: 2,
    name: "项目需求B",
    manager: "李四",
    status: "已完成"
  }
]);
</script>

<template>
  <div class="project-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>项目需求管理</span>
          <el-button type="primary">新增需求</el-button>
        </div>
      </template>

      <el-table :data="projectList" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="需求名称" />
        <el-table-column prop="manager" label="负责人" />
        <el-table-column prop="status" label="状态" />
        <el-table-column label="操作" width="200">
          <template #default="">
            <el-button size="small" type="primary">编辑</el-button>
            <el-button size="small">详情</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<style scoped>
.project-container {
  padding: 20px;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
