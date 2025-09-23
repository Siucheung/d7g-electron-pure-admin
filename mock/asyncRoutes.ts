// 模拟后端动态生成路由
import { defineFakeRoute } from "vite-plugin-fake-server/client";

/**
 * roles：页面级别权限，这里模拟二种 "admin"、"common"
 * admin：管理员角色
 * common：普通角色
 */
const permissionRouter = {
  path: "/permission",
  meta: {
    title: "权限管理",
    icon: "ep:lollipop",
    rank: 90
  },
  children: [
    {
      path: "/permission/page/index",
      name: "PermissionPage",
      meta: {
        title: "页面权限",
        roles: ["admin", "common"],
        icon: "ep:circle-check"
      }
    },
    {
      path: "/permission/button",
      meta: {
        title: "按钮权限",
        roles: ["admin", "common"],
        icon: "ep:key"
      },
      children: [
        {
          path: "/permission/button/router",
          component: "permission/button/index",
          name: "PermissionButtonRouter",
          meta: {
            title: "路由返回按钮权限",
            auths: [
              "permission:btn:add",
              "permission:btn:edit",
              "permission:btn:delete"
            ],
            icon: "ep:route"
          }
        },
        {
          path: "/permission/button/login",
          component: "permission/button/perms",
          name: "PermissionButtonLogin",
          meta: {
            title: "登录接口返回按钮权限",
            icon: "ep:position"
          }
        }
      ]
    }
  ]
};

// 最简代码，也就是这些字段必须有
const ampCaseRouter = {
  path: "/case",
  meta: {
    title: "案例管理",
    icon: "ic:twotone-cases",
    rank: 10
  },
  children: [
    {
      path: "/case/index",
      name: "CASEKEY",
      meta: {
        title: "案例管理",
        icon: "ic:twotone-cases"
      }
    },
    {
      path: "/case/review",
      name: "CASEREVIEW",
      meta: {
        title: "案例评审",
        icon: "ic:baseline-rate-review"
      }
    }
  ]
};

const ampPlanRouter = {
  path: "/plan",
  meta: {
    title: "计划管理",
    icon: "ic:baseline-airplane-ticket",
    rank: 20
  },
  children: [
    {
      path: "/plan/index",
      name: "PLANKEY",
      meta: {
        title: "计划管理",
        icon: "ic:baseline-airplane-ticket"
      }
    },
    {
      path: "/plan/review",
      name: "PLANREVIEW",
      meta: {
        title: "计划评审",
        icon: "ic:baseline-rate-review"
      }
    }
  ]
};

const ampExecuteRouter = {
  path: "/execute",
  meta: {
    title: "执行管理",
    icon: "ic:round-done-outline",
    rank: 30
  },
  children: [
    {
      path: "/execute/index",
      name: "EXECUTEKEY",
      meta: {
        title: "执行管理",
        icon: "ic:round-done-outline"
      }
    },
    {
      path: "/execute/template",
      name: "EXECUTETEMPLATE",
      meta: {
        title: "脚本模板",
        icon: "ic:baseline-description"
      }
    },
    {
      path: "/execute/scene",
      name: "EXECUTESCENE",
      meta: {
        title: "执行场景",
        icon: "ic:baseline-wb-incandescent"
      }
    },
    {
      path: "/execute/service",
      name: "EXECUTESERVICE",
      meta: {
        title: "服务配置",
        icon: "ic:baseline-settings-applications"
      }
    }
  ]
};

const ampDefeatRouter = {
  path: "/defeat",
  meta: {
    title: "缺陷管理",
    icon: "ic:baseline-disabled-by-default",
    rank: 40
  },
  children: [
    {
      path: "/defeat/index",
      name: "DEFEATKEY",
      meta: {
        title: "缺陷管理",
        icon: "ic:baseline-disabled-by-default"
      }
    },
    {
      path: "/defeat/review",
      name: "DEFEATREVIEW",
      meta: {
        title: "缺陷仲裁",
        icon: "ic:baseline-gavel"
      }
    }
  ]
};

const ampReportRouter = {
  path: "/report",
  meta: {
    title: "报告统计",
    icon: "ic:baseline-contact-page",
    rank: 50
  },
  children: [
    {
      path: "/report/index",
      name: "REPORTKEY",
      meta: {
        title: "报告统计",
        icon: "ic:baseline-contact-page"
      }
    },
    {
      path: "/report/user",
      name: "USER",
      meta: {
        title: "人员报表",
        icon: "ic:baseline-person"
      }
    },
    {
      path: "/report/project",
      name: "PROJECT",
      meta: {
        title: "项目报表",
        icon: "ic:baseline-assignment"
      }
    }
  ]
};

const ampProjectRouter = {
  path: "/project",
  meta: {
    title: "项目管理",
    icon: "ic:baseline-assignment",
    rank: 60
  },
  children: [
    {
      path: "/project/index",
      name: "PROJECTKEY",
      meta: {
        title: "项目需求管理",
        icon: "ic:baseline-assignment"
      }
    },
    {
      path: "/project/review",
      name: "PROJECTREVIEW",
      meta: {
        title: "项目评审",
        icon: "ic:baseline-rate-review"
      }
    }
  ]
};

const ampConfigRouter = {
  path: "/config",
  meta: {
    title: "配置管理",
    icon: "ic:sharp-settings-suggest",
    rank: 70
  },
  children: [
    {
      path: "/config/index",
      name: "CONFIGKEY",
      meta: {
        title: "项目参数配置",
        icon: "ic:baseline-settings"
      }
    },
    {
      path: "/config/sysenv",
      name: "CONFIGSYSENV",
      meta: {
        title: "项目环境配置",
        icon: "ic:baseline-developer-board"
      }
    },
    {
      path: "/config/dict",
      name: "CONFIGDICT",
      meta: {
        title: "全局字典数据配置",
        icon: "ic:baseline-menu-book"
      }
    }
  ]
};

// 最简代码，也就是这些字段必须有
const frameRouter = {
  path: "/iframe",
  meta: {
    title: "个人履历",
    icon: "ic:baseline-web-asset",
    rank: 80
  },
  children: [
    // 内嵌 iframe
    {
      path: "/iframe/feishu",
      // name必须写，写法随意
      name: "anything",
      meta: {
        title: "张晓阳个人履历",
        showParent: true, // 是否在父菜单中显示
        icon: "ic:baseline-videogame-asset",
        // 需要内嵌页面的地址
        frameSrc:
          "https://z79dolh73t.feishu.cn/docx/H6fWdixvHoNGouxEztCcyj7Kngd?from=from_copylink"
        // 内嵌的iframe页面是否开启首次加载动画，默认true，下面可以不写，如果内嵌的iframe页面已经存在首加载动画，可以将frameLoading设为false
        // frameLoading: true
      }
    }
  ]
};

export default defineFakeRoute([
  {
    url: "/get-async-routes",
    method: "get",
    response: () => {
      return {
        success: true,
        data: [
          permissionRouter,
          ampCaseRouter,
          ampPlanRouter,
          ampExecuteRouter,
          ampDefeatRouter,
          ampReportRouter,
          ampProjectRouter,
          ampConfigRouter,
          frameRouter
        ]
      };
    }
  }
]);
