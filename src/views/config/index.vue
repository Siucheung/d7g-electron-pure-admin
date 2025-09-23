<script setup lang="ts">
defineOptions({
  name: "CONFIGKEY"
});

import { ref } from "vue";

const configList = ref([
  {
    id: 1,
    name: "系统参数1",
    value: "value1",
    description: "系统参数描述"
  },
  {
    id: 2,
    name: "系统参数2",
    value: "value2",
    description: "系统参数描述"
  }
]);
</script>

<template>
  <div class="config-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>项目系统参数配置</span>
          <el-button type="primary">新增参数</el-button>
        </div>
      </template>

      <el-table :data="configList" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="参数名称" />
        <el-table-column prop="value" label="参数值" />
        <el-table-column prop="description" label="描述" />
        <el-table-column label="操作" width="200">
          <template #default="">
            <el-button size="small" type="primary">编辑</el-button>
            <el-button size="small" type="danger">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<style scoped>
.config-container {
  padding: 20px;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
