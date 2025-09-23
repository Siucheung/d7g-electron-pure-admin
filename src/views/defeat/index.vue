<script setup lang="ts">
defineOptions({
  name: "DEFEATKEY"
});

import { ref } from "vue";

const defectList = ref([
  {
    id: 1,
    title: "登录功能异常",
    level: "高",
    status: "待处理"
  },
  {
    id: 2,
    title: "页面显示错位",
    level: "中",
    status: "处理中"
  }
]);
</script>

<template>
  <div class="defeat-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>缺陷管理</span>
          <el-button type="primary">新增缺陷</el-button>
        </div>
      </template>

      <el-table :data="defectList" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="title" label="缺陷标题" />
        <el-table-column prop="level" label="严重级别" />
        <el-table-column prop="status" label="状态" />
        <el-table-column label="操作" width="200">
          <template #default="">
            <el-button size="small" type="primary">处理</el-button>
            <el-button size="small">详情</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<style scoped>
.defeat-container {
  padding: 20px;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
