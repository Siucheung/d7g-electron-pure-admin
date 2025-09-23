<script setup lang="ts">
defineOptions({
  name: "CASEREVIEW"
});

import { ref } from "vue";

const reviewList = ref([
  {
    id: 1,
    title: "案例评审1",
    status: "待评审",
    reviewer: "张三"
  },
  {
    id: 2,
    title: "案例评审2",
    status: "已通过",
    reviewer: "李四"
  }
]);

const activeTab = ref("pending");
</script>

<template>
  <div class="review-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>案例评审</span>
        </div>
      </template>

      <el-tabs v-model="activeTab">
        <el-tab-pane label="待评审" name="pending">
          <el-table
            :data="reviewList.filter(item => item.status === '待评审')"
            style="width: 100%"
          >
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column prop="title" label="案例标题" />
            <el-table-column prop="reviewer" label="评审人" />
            <el-table-column label="操作" width="200">
              <template #default="">
                <el-button size="small" type="primary">评审</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <el-tab-pane label="已评审" name="completed">
          <el-table
            :data="reviewList.filter(item => item.status === '已通过')"
            style="width: 100%"
          >
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column prop="title" label="案例标题" />
            <el-table-column prop="reviewer" label="评审人" />
            <el-table-column prop="status" label="状态" />
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<style scoped>
.review-container {
  padding: 20px;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
