/** 简历结构化数据（内容参考 PDF） */
export const profile = {
  name: '胡小玉',
  title: '前端开发工程师',
  phone: '13588296107',
  email: 'm13588296107@163.com',
  experienceYears: '8 年',
  intention: '前端开发工程师',
  city: '杭州',
  tagline:
    '擅长 Vue 生态与工程化，具备从 0 到 1 搭建 PC / 移动端 / 大屏与小程序的能力，关注性能、可维护性与团队协作。',
}

export const jobs = [
  {
    company: '杭州吾盛智能建造科技有限公司',
    role: '前端开发工程师',
    period: '2024.11 — 2026.04',
    highlights: [
      '独立完成工地数据各核心模块的 Web / 小程序（uni-app）前端研发落地，保障工地场景下业务功能的稳定性与流畅性。',
      '针对多维度、大数据量场景持续做前端性能优化，优化数据渲染与请求交互逻辑，提升产品体验。',
      '结合业务特性开发并维护业务组件库，封装可复用组件，提升团队开发效率。',
      '与产品、后端、工程技术团队紧密协作，理解工业数据业务逻辑，完成与物联网设备数据、后端业务数据的高效对接及数据孪生大屏展示。',
      '参与系统智能助理（智能体）研发，结合系统数据库内容实现 AI 智能对话。',
    ],
    achievements: [
      '吾盛数智工地小程序',
      '吾盛智能数链后台管理',
      '数据孪生大屏',
      '公司官网',
    ],
  },
  {
    company: '杭州百城智联科技有限公司',
    role: '前端开发（负责人向）',
    period: '2018.08 — 2024.04',
    highlights: [
      '主导 PC 端系统与移动端 H5 从 0 到 1 建设，完成前端架构设计与工程化配置，保障平台快速上线与稳定运行。',
      '搭建组件库与项目集成框架，优化 Webpack 打包配置，减小包体、提升构建速度，提高团队开发与部署效率。',
      '带领团队与产品、后端等跨部门协作，推进项目全流程落地，保障多个大型项目按时交付。',
      '研究并引入前沿技术，将 AI 能力与新框架特性应用于实际开发，提升团队技术能力与交付效率。',
    ],
    achievements: [
      '蓝小鲸绘本馆',
      '蓝小章书单',
      '十商学院',
      '萧山公交网',
      '台州数羽数据孪生大屏等',
    ],
  },
]

export const projects = [
  {
    name: '数智工地移动端应用',
    period: '2024.11 — 2026.04',
    stack: 'uni-app · wot-design-uni · TypeScript · Vuex',
    summary:
      '涵盖安全、质量、物资、机械、施工、物联网、计量七大功能模块，结合大数据与物联网即时追踪施工环境与资源消耗，支撑资源分配与成本管理。',
    points: [
      '基于 uni-app 实现多端统一开发，适配微信小程序、H5 及 Android。',
      '封装签名、审批流、部门人员树形选择等业务通用组件，降低项目耦合。',
      '使用 Vuex 统一管理设备状态、用户权限与多端缓存数据，实现跨页面 / 跨组件共享。',
    ],
  },
  {
    name: '工地后台管理',
    period: '2024.11 — 2026.04',
    stack: 'Vue 2/3 · Element Plus · TypeScript · Pinia · Vite',
    summary:
      '基于数字化与物联网实现人、机、料、法、环全要素智能化管控，通过实时监测、隐患预警、资源优化与大数据分析辅助决策。',
    points: [
      '基于 Element Plus 与 Tailwind CSS 封装公共组件（文件上传 / 预览、可拖拽表格、搜索栏等）与自定义指令。',
      '采用 Vue 3 + Vite 工程化架构，使用 Pinia 管理状态。',
      '基于 RBAC 结合 Vue Router 实现路由 / 按钮级权限，封装权限指令。',
      '集成通义千问 API，实现自然语言查询设备运行状态、物资机械库存、单位工程施工状态等智能问答。',
    ],
  },
  {
    name: '阅读器 & 绘本通项目',
    role: '前端开发及项目负责人',
    period: '2022.03 — 2024.04',
    stack: 'Vue 3 · TypeScript · Vue Router · Vuex · 微信小程序',
    summary:
      '覆盖学校 / 教育局端活动合作（如南浔阅读、十商阅读）、内部管理平台与公司官网；含多个小程序与后台，实现电子绘本购买与推送、活动报名、测评问答、阅读数据分析等。',
    points: [
      '负责系统前端架构搭建与模块划分，提高可维护性与开发效率。',
      '开发适配设计体系的组件库（基础组件 + 业务定制组件）。',
      '设计并实现登录鉴权、用户角色等核心模块并沉淀文档。',
    ],
  },
  {
    name: '台州数羽 · 数据孪生项目',
    period: '2023.11 — 2024.04',
    stack: 'Vue 2 · Element UI · Vuex · ECharts · Three.js',
    summary:
      '园区电力、水力等大屏展示，含资产管理、智慧能耗、成本管理、设备管理等模块；含图表联动、监控视频流、Canvas 等能力。',
    points: [
      '从 0 到 1 完成大屏开发，合理拆分业务与通用组件。',
      '使用 ECharts 构建大屏图表，实现地图块级展示与下钻。',
      '封装 axios 完成数据交互，使用 Vuex 管理接口数据。',
      '结合 BigemapGIS + GeoJSON 获取街道地图边界数据。',
    ],
  },
]

export const education = {
  school: '浙大城市学院',
  degree: '本科',
  major: '软件工程',
  period: '2014 — 2018',
}

/** Bento 技能区展示（与简历能力对应，偏视觉分组） */
export const skillBento = {
  featured: {
    title: '前端工程',
    body: '负责架构设计、组件库与工程化落地，熟悉 Vue 生态与中大型系统的可维护性建设。',
    tags: ['Vue 3', 'TypeScript', 'Vite', 'Pinia / Vuex', 'Webpack', 'Element Plus'],
  },
  tiles: [
    {
      title: '数据可视化',
      body: '大屏、图表联动、地图与三维场景展示。',
      tags: ['ECharts', 'Three.js', 'Canvas', 'GIS'],
      variant: 'peach',
    },
    {
      title: '跨端交付',
      body: 'Web、H5 与小程序一体化开发与性能优化。',
      tags: ['uni-app', '微信小程序', '移动端'],
      variant: 'sage',
    },
    {
      title: '工程化 & AI',
      body: '权限体系、构建优化，以及业务场景下的智能问答能力。',
      tags: ['RBAC', '通义千问', 'Git', 'RESTful'],
      variant: 'mist',
    },
  ],
}

export const socialLinks = [
  { label: '邮箱', href: 'mailto:m13588296107@163.com' },
  { label: '电话', href: 'tel:13588296107' },
]

export const skills = [
  '精通 HTML5、CSS3、JavaScript、TypeScript，熟练运用 ES6+，具备模块化与工程化思维。',
  '精通 Vue 3 及核心原理，熟练使用 Vue 2/3、React，掌握 Pinia、Vuex、Vue Router、Hooks、React Router 等，具备大型项目从 0 到 1 架构与开发经验。',
  '熟练使用 ECharts，具备大屏可视化、图表交互与地理信息可视化经验；了解 BigemapGIS + GeoJSON、Three.js、Canvas 等。',
  '熟悉 Webpack，能完成集成框架与组件库搭建，具备打包优化与性能调优实战经验。',
  '精通 Ajax / 异步编程，熟悉 RESTful 与 axios 封装；熟练使用 Git。',
  '熟悉微信小程序与 uni-app 跨端开发；了解云原生与容器化；能结合 AI 提升开发效率与质量。',
  '熟悉 AI 辅助编程，能结合 AI 高效、准确地落地业务需求。',
]
