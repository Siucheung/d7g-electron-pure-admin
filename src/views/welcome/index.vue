<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useRouter } from "vue-router";
import { ElCard, ElRow, ElCol, ElButton, ElIcon } from "element-plus";
import {
  Calendar,
  User,
  Setting,
  Document,
  DataAnalysis,
  Bell,
  Avatar,
  Management
} from "@element-plus/icons-vue";

defineOptions({
  name: "Welcome"
});

const router = useRouter();
const isDarkMode = ref(false);

const features = ref([
  {
    icon: Management,
    title: "项目管理",
    description: "统一管理项目信息，跟踪项目进度",
    path: "/project"
  },
  {
    icon: Document,
    title: "测试用例",
    description: "创建和管理测试用例，确保产品质量",
    path: "/case"
  },
  {
    icon: DataAnalysis,
    title: "测试执行",
    description: "执行测试任务，监控测试过程",
    path: "/execute"
  },
  {
    icon: Bell,
    title: "测试计划",
    description: "制定测试计划，分配测试任务",
    path: "/plan"
  },
  {
    icon: Avatar,
    title: "缺陷管理",
    description: "跟踪和管理测试中发现的问题",
    path: "/defeat"
  },
  {
    icon: Calendar,
    title: "测试报告",
    description: "生成详细测试报告，分析测试结果",
    path: "/report"
  }
]);

// 检查主题模式
const checkThemeMode = () => {
  isDarkMode.value = document.documentElement.classList.contains("dark");
};

// 监听主题变化
const handleThemeChange = () => {
  checkThemeMode();
};

const navigateTo = (path: string) => {
  router.push(path);
};

onMounted(() => {
  checkThemeMode();
  // 监听主题变化
  const observer = new MutationObserver(handleThemeChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"]
  });
});
</script>

<template>
  <div class="welcome-container">
    <el-card class="welcome-card">
      <template #header>
        <div class="card-header">
          <span class="welcome-title">欢迎使用测试管理系统</span>
        </div>
      </template>

      <div class="welcome-content">
        <p class="welcome-subtitle">
          基于 Electron + Vue 3 + Element Plus 的现代化测试管理平台
        </p>

        <el-row :gutter="20" class="features-row">
          <el-col
            v-for="(feature, index) in features"
            :key="index"
            :xs="24"
            :sm="12"
            :md="8"
            :lg="8"
            :xl="8"
            class="feature-col"
          >
            <el-card class="feature-card" shadow="hover">
              <div class="feature-content">
                <el-icon :size="40" class="feature-icon">
                  <component :is="feature.icon" />
                </el-icon>
                <h3 class="feature-title">{{ feature.title }}</h3>
                <p class="feature-description">{{ feature.description }}</p>
                <el-button
                  type="primary"
                  link
                  class="feature-button"
                  @click="navigateTo(feature.path)"
                >
                  立即体验
                </el-button>
              </div>
            </el-card>
          </el-col>
        </el-row>

        <div class="stats-section">
          <el-row :gutter="20">
            <el-col :span="8">
              <div class="stat-item">
                <div class="stat-number">12</div>
                <div class="stat-label">进行中的项目</div>
              </div>
            </el-col>
            <el-col :span="8">
              <div class="stat-item">
                <div class="stat-number">24</div>
                <div class="stat-label">待执行任务</div>
              </div>
            </el-col>
            <el-col :span="8">
              <div class="stat-item">
                <div class="stat-number">8</div>
                <div class="stat-label">待解决问题</div>
              </div>
            </el-col>
          </el-row>
        </div>
      </div>
    </el-card>

    <el-card class="quick-actions-card">
      <template #header>
        <div class="card-header">
          <span>快捷操作</span>
        </div>
      </template>

      <div class="quick-actions">
        <el-button type="primary" @click="navigateTo('/project')">
          <el-icon><Management /></el-icon>
          新建项目
        </el-button>
        <el-button type="success" @click="navigateTo('/case')">
          <el-icon><Document /></el-icon>
          创建用例
        </el-button>
        <el-button type="warning" @click="navigateTo('/plan')">
          <el-icon><Bell /></el-icon>
          制定计划
        </el-button>
        <el-button type="danger" @click="navigateTo('/defeat')">
          <el-icon><Avatar /></el-icon>
          报告缺陷
        </el-button>
        <el-button @click="navigateTo('/config')">
          <el-icon><Setting /></el-icon>
          系统配置
        </el-button>
      </div>
    </el-card>
  </div>
</template>

<style scoped>
.welcome-container {
  min-height: calc(100vh - 48px);
  padding: 20px;
  background-color: #f5f7f9;
}

.welcome-container :deep(.el-card) {
  --el-card-bg-color: #fff;
}

html.dark .welcome-container {
  background-color: #020409;
}

html.dark .welcome-container :deep(.el-card) {
  --el-card-bg-color: var(--el-bg-color);

  border-color: var(--el-border-color);
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.welcome-title {
  font-size: 24px;
  font-weight: bold;
  color: #303133;
}

html.dark .welcome-title {
  color: #e5eaf3;
}

.welcome-subtitle {
  margin-bottom: 30px;
  font-size: 16px;
  color: #606266;
  text-align: center;
}

html.dark .welcome-subtitle {
  color: #a3a6ad;
}

.features-row {
  margin-bottom: 30px;
}

.feature-col {
  margin-bottom: 20px;
}

.feature-card {
  height: 100%;
  transition: transform 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
}

.feature-content {
  padding: 20px 10px;
  text-align: center;
}

.feature-icon {
  margin-bottom: 15px;
  color: #409eff;
}

html.dark .feature-icon {
  color: #79bbff;
}

.feature-title {
  margin-bottom: 10px;
  font-size: 18px;
  color: #303133;
}

html.dark .feature-title {
  color: #e5eaf3;
}

.feature-description {
  min-height: 40px;
  margin-bottom: 15px;
  font-size: 14px;
  color: #606266;
}

html.dark .feature-description {
  color: #a3a6ad;
}

.feature-button {
  font-weight: bold;
}

.stats-section {
  padding: 20px;
  margin-top: 20px;
  background-color: #f0f2f5;
  border-radius: 8px;
}

html.dark .stats-section {
  background-color: #1d1e1f;
}

.stat-item {
  text-align: center;
}

.stat-number {
  font-size: 28px;
  font-weight: bold;
  color: #409eff;
}

html.dark .stat-number {
  color: #79bbff;
}

.stat-label {
  margin-top: 5px;
  font-size: 14px;
  color: #606266;
}

html.dark .stat-label {
  color: #a3a6ad;
}

.quick-actions-card {
  margin-bottom: 20px;
}

.quick-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
}

.quick-actions .el-button {
  display: flex;
  gap: 5px;
  align-items: center;
  justify-content: center;
}

@media (width <= 768px) {
  .welcome-container {
    padding: 10px;
  }

  .quick-actions {
    flex-direction: column;
  }

  .quick-actions .el-button {
    width: 100%;
  }

  .stats-section {
    padding: 10px;
  }

  .stat-item {
    margin-bottom: 15px;
  }
}
</style>
