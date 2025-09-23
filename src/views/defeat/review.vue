<script setup lang="ts">
defineOptions({
  name: "DEFEATREVIEW"
});

import { ref } from "vue";

const reviewList = ref([
  {
    id: 1,
    title: "缺陷仲裁1",
    applicant: "张三",
    status: "待仲裁"
  },
  {
    id: 2,
    title: "缺陷仲裁2",
    applicant: "李四",
    status: "已仲裁"
  }
]);
</script>

<template>
  <div class="defeat-review-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>缺陷仲裁</span>
        </div>
      </template>

      <el-table :data="reviewList" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="title" label="仲裁事项" />
        <el-table-column prop="applicant" label="申请人" />
        <el-table-column prop="status" label="状态" />
        <el-table-column label="操作" width="200">
          <template #default="">
            <el-button size="small" type="primary">仲裁</el-button>
            <el-button size="small">详情</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<style scoped>
.defeat-review-container {
  padding: 20px;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
