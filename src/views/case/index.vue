<script setup lang="ts">
defineOptions({
  name: "CASEKEY"
});

import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const caseList = ref([
  {
    id: 1,
    title: "测试案例1",
    description: "这是一个测试案例的描述信息"
  },
  {
    id: 2,
    title: "测试案例2",
    description: "这是另一个测试案例的描述信息"
  }
]);

function viewCase(id: number) {
  console.log("查看案例:", id);
}
</script>

<template>
  <div class="case-container">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>案例管理</span>
          <el-button type="primary">新增案例</el-button>
        </div>
      </template>
      <el-table :data="caseList" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="title" label="案例标题" />
        <el-table-column prop="description" label="描述" />
        <el-table-column label="操作" width="200">
          <template #default="scope">
            <el-button size="small" @click="viewCase(scope.row.id)"
              >查看</el-button
            >
            <el-button size="small" type="primary">编辑</el-button>
            <el-button size="small" type="danger">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<style scoped>
.case-container {
  padding: 20px;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
