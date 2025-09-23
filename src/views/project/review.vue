<script setup lang="ts">
defineOptions({
  name: "PROJECTREVIEW"
});

import { ref } from "vue";

const reviewList = ref([
  {
    id: 1,
    name: "项目评审A",
    reviewer: "王五",
    status: "待评审"
  },
  {
    id: 2,
    name: "项目评审B",
    reviewer: "赵六",
    status: "已通过"
  }
]);
</script>

<template>
  <div class="project-review-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>项目评审</span>
        </div>
      </template>

      <el-table :data="reviewList" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="评审项目" />
        <el-table-column prop="reviewer" label="评审人" />
        <el-table-column prop="status" label="状态" />
        <el-table-column label="操作" width="200">
          <template #default="scope">
            <el-button
              v-if="scope.row.status === '待评审'"
              size="small"
              type="primary"
              >评审</el-button
            >
            <el-button size="small">详情</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<style scoped>
.project-review-container {
  padding: 20px;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
