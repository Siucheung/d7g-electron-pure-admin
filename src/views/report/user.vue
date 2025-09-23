<script setup lang="ts">
defineOptions({
  name: "USER"
});

import { ref } from "vue";

const userList = ref([
  {
    id: 1,
    name: "张三",
    department: "测试部",
    reportCount: 10
  },
  {
    id: 2,
    name: "李四",
    department: "开发部",
    reportCount: 5
  }
]);
</script>

<template>
  <div class="user-report-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>人员报表</span>
        </div>
      </template>

      <el-table :data="userList" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="姓名" />
        <el-table-column prop="department" label="部门" />
        <el-table-column prop="reportCount" label="报告数" />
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
.user-report-container {
  padding: 20px;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
