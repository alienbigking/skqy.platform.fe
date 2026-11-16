export const routes = [
  {
    path: '/',
    component: '@/pages/main',
    routes: [
      {
        name: '钱包慢点内容治理',
        path: '/qianBaoMD',
        component: '@/pages/qianBaoMD/components/wallet',
        wrappers: ['@/wrappers/auth']
      },
      {
        name: '工作台',
        path: '/workbench',
        component: '@/pages/workbench/components/workbench',
        customClass: 'workbench',
        wrappers: ['@/wrappers/auth']
      },
      {
        name: '菜单栏配置',
        path: '/menu/list',
        component: '@/pages/menu/components/menu',
        customClass: 'menu',
        wrappers: ['@/wrappers/auth']
      },
      {
        name: '角色管理',
        path: '/role',
        component: '@/pages/role/components/role',
        customClass: 'role',
        wrappers: ['@/wrappers/auth']
      },
      {
        name: '权限管理',
        path: '/permission',
        component: '@/pages/permission/components/permission',
        customClass: 'permission',
        wrappers: ['@/wrappers/auth']
      },
      {
        name: '用户管理',
        path: '/user',
        component: '@/pages/user/components/user',
        customClass: 'user',
        wrappers: ['@/wrappers/auth']
      },
      {
        name: '文件管理',
        path: '/file',
        component: '@/pages/file/components/file',
        customClass: 'file',
        wrappers: ['@/wrappers/auth']
      },
      {
        name: '邮件管理',
        path: '/email',
        component: '@/pages/email/components/email',
        customClass: 'email',
        wrappers: ['@/wrappers/auth']
      },
      {
        name: '授权客户端',
        path: '/oauth/client',
        component: '@/pages/oauthClient/components/oauthClient',
        customClass: 'oauthClient',
        wrappers: ['@/wrappers/auth']
      },
      {
        name: 'Discount Expert 首页配置',
        path: '/discountExpert/home',
        component: '@/pages/discountExpert/home/components/home',
        customClass: 'discountExpertHome',
        wrappers: ['@/wrappers/auth']
      },
      {
        name: '骨科云管理',
        path: '/orthoCloud',
        component: '@/pages/orthoCloud/components/orthoCloud',
        customClass: 'orthoCloud',
        wrappers: ['@/wrappers/auth']
      },
      {
        path: '/deepTab',
        redirect: '/deepTab/feedback',
        wrappers: ['@/wrappers/auth']
      },
      {
        name: 'DeepTab 反馈管理',
        path: '/deepTab/feedback',
        component: '@/pages/deepTab/feedback/components/feedback',
        customClass: 'deepTabFeedback',
        wrappers: ['@/wrappers/auth']
      },
      {
        name: 'DeepTab 邀请管理',
        path: '/deepTab/invitations',
        component: '@/pages/deepTab/invitations/components/invitations',
        customClass: 'deepTabInvitations',
        wrappers: ['@/wrappers/auth']
      },
      {
        name: 'DeepTab 壁纸管理',
        path: '/deepTab/wallpapers',
        component: '@/pages/deepTab/wallpapers/components/wallpapers',
        customClass: 'deepTabWallpapers',
        wrappers: ['@/wrappers/auth']
      },
      {
        name: 'DeepTab 通知管理',
        path: '/deepTab/notifications',
        component: '@/pages/deepTab/notifications/components/notifications',
        customClass: 'deepTabNotifications',
        wrappers: ['@/wrappers/auth']
      },
      {
        name: 'DeepTab 宠物语录管理',
        path: '/deepTab/pet-messages',
        component: '@/pages/deepTab/petMessages/components/petMessages',
        customClass: 'deepTabPetMessages',
        wrappers: ['@/wrappers/auth']
      },
      {
        name: 'DeepTab 同步管理',
        path: '/deepTab/sync',
        component: '@/pages/deepTab/sync/components/sync',
        customClass: 'deepTabSync',
        wrappers: ['@/wrappers/auth']
      }
    ]
  },
  {
    name: '登录',
    path: '/login',
    component: '@/pages/login/components/login',
    customClass: 'login'
  },
  { path: '/404', component: '@/pages/common/components/the404' },
  { path: '/403', component: '@/pages/common/components/the403' },
  { path: '/500', component: '@/pages/common/components/the500' }
]
