<script setup lang="ts">
defineOptions({
  name: "EXECUTESERVICE"
});

import { ref } from "vue";

const serviceList = ref([
  {
    id: 1,
    name: "用户服务",
    url: "https://api.example.com/user",
    status: "正常"
  },
  {
    id: 2,
    name: "订单服务",
    url: "https://api.example.com/order",
    status: "异常"
  }
]);
</script>

<template>
  <div class="service-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>服务配置</span>
          <el-button type="primary">新增服务</el-button>
        </div>
      </template>

      <el-table :data="serviceList" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="服务名称" />
        <el-table-column prop="url" label="服务地址" />
        <el-table-column prop="status" label="状态" />
        <el-table-column label="操作" width="200">
          <template #default="">
            <el-button size="small" type="primary">测试</el-button>
            <el-button size="small">编辑</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<style scoped>
.service-container {
  padding: 20px;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
