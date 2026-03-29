import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { getToken } from '@/utils/auth'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue'),
    meta: { title: '登录' }
  },
  {
    path: '/',
    component: () => import('@/components/layout/Layout.vue'),
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '首页', icon: 'HomeFilled' }
      },
      {
        path: 'masterdata',
        name: 'MasterData',
        component: () => import('@/components/layout/Wrapper.vue'),
        meta: { title: '基础主数据', icon: 'OfficeBuilding' },
        children: [
          {
            path: 'warehouse',
            name: 'Warehouse',
            component: () => import('@/views/masterdata/warehouse/index.vue'),
            meta: { title: '库区管理' }
          },
          {
            path: 'bin',
            name: 'Bin',
            component: () => import('@/views/masterdata/bin/index.vue'),
            meta: { title: '仓房管理' }
          },
          {
            path: 'position',
            name: 'Position',
            component: () => import('@/views/masterdata/position/index.vue'),
            meta: { title: '货位管理' }
          }
        ]
      },
      {
        path: 'inventory',
        name: 'Inventory',
        component: () => import('@/components/layout/Wrapper.vue'),
        meta: { title: '库存管理', icon: 'Box' },
        children: [
          {
            path: 'stock',
            name: 'Stock',
            component: () => import('@/views/inventory/stock/index.vue'),
            meta: { title: '库存查询' }
          },
          {
            path: 'inbound',
            name: 'Inbound',
            component: () => import('@/views/inventory/inbound/index.vue'),
            meta: { title: '入库管理' }
          },
          {
            path: 'outbound',
            name: 'Outbound',
            component: () => import('@/views/inventory/outbound/index.vue'),
            meta: { title: '出库管理' }
          }
        ]
      },
      {
        path: 'graincondition',
        name: 'GrainCondition',
        component: () => import('@/components/layout/Wrapper.vue'),
        meta: { title: '粮情检测', icon: 'DataLine' },
        children: [
          {
            path: 'record',
            name: 'GrainRecord',
            component: () => import('@/views/graincondition/record/index.vue'),
            meta: { title: '粮情记录' }
          },
          {
            path: 'alarm',
            name: 'Alarm',
            component: () => import('@/views/graincondition/alarm/index.vue'),
            meta: { title: '报警管理' }
          }
        ]
      },
      {
        path: 'operation',
        name: 'Operation',
        component: () => import('@/components/layout/Wrapper.vue'),
        meta: { title: '仓储作业', icon: 'Setting' },
        children: [
          {
            path: 'scheme',
            name: 'OperationScheme',
            component: () => import('@/views/operation/scheme/index.vue'),
            meta: { title: '作业方案' }
          },
          {
            path: 'record',
            name: 'OperationRecord',
            component: () => import('@/views/operation/record/index.vue'),
            meta: { title: '作业记录' }
          }
        ]
      },
      {
        path: 'report',
        name: 'Report',
        component: () => import('@/views/report/index.vue'),
        meta: { title: '数据报表', icon: 'DataAnalysis' }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  document.title = to.meta.title ? `${to.meta.title} - 神盾仓储` : '神盾仓储'
  const token = getToken()
  if (to.path === '/login') {
    next()
  } else if (!token) {
    next('/login')
  } else {
    next()
  }
})

export default router
