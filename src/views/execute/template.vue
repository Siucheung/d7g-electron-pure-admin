<script setup lang="ts">
defineOptions({
  name: "EXECUTETEMPLATE"
});

import { ref } from "vue";

const templateList = ref([
  {
    id: 1,
    name: "Web UI测试模板",
    type: "UI测试",
    creator: "张三"
  },
  {
    id: 2,
    name: "接口测试模板",
    type: "API测试",
    creator: "李四"
  }
]);
</script>

<template>
  <div class="template-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>脚本模板</span>
          <el-button type="primary">新增模板</el-button>
        </div>
      </template>

      <el-table :data="templateList" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="模板名称" />
        <el-table-column prop="type" label="类型" />
        <el-table-column prop="creator" label="创建人" />
        <el-table-column label="操作" width="200">
          <template #default="">
            <el-button size="small" type="primary">编辑</el-button>
            <el-button size="small">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<style scoped>
.template-container {
  padding: 20px;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
