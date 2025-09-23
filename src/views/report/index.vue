<script setup lang="ts">
defineOptions({
  name: "REPORTKEY"
});

import { ref } from "vue";

const reportList = ref([
  {
    id: 1,
    name: "测试报告1",
    date: "2023-06-01",
    creator: "张三"
  },
  {
    id: 2,
    name: "测试报告2",
    date: "2023-06-05",
    creator: "李四"
  }
]);
</script>

<template>
  <div class="report-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>报告统计</span>
        </div>
      </template>

      <el-table :data="reportList" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="报告名称" />
        <el-table-column prop="date" label="生成日期" />
        <el-table-column prop="creator" label="创建人" />
        <el-table-column label="操作" width="200">
          <template #default="">
            <el-button size="small" type="primary">查看</el-button>
            <el-button size="small">下载</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<style scoped>
.report-container {
  padding: 20px;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
