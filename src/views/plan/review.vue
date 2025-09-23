<script setup lang="ts">
defineOptions({
  name: "PLANREVIEW"
});

import { ref } from "vue";

const reviewList = ref([
  {
    id: 1,
    title: "计划评审1",
    reviewer: "张三",
    date: "2023-06-01"
  },
  {
    id: 2,
    title: "计划评审2",
    reviewer: "李四",
    date: "2023-06-05"
  }
]);
</script>

<template>
  <div class="plan-review-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>计划评审</span>
        </div>
      </template>

      <el-table :data="reviewList" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="title" label="计划标题" />
        <el-table-column prop="reviewer" label="评审人" />
        <el-table-column prop="date" label="评审日期" />
        <el-table-column label="操作" width="200">
          <template #default="">
            <el-button size="small" type="primary">评审</el-button>
            <el-button size="small">详情</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<style scoped>
.plan-review-container {
  padding: 20px;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
