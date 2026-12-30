export interface LinkItem {
  title: string;
  href: string;
  meta?: string;
}

export interface ProjectItem {
  name: string;
  description: string;
  lang: string;
  href: string;
}

export interface LabItem {
  title: string;
  summary: string;
  href: string;
  tag: string;
}

export const siteConfig = {
  siteUrl: "https://aha.rhsphere.com",
  title: "Depeng Lu · rhSphere",
  description: "Depeng Lu (rhSphere) 的个人主页与数字自留地。",
  profile: {
    name: "Depeng Lu",
    handle: "@rhSphere",
    headline: "专注于后端架构、分布式系统与高并发工程实践，平时在这里留存一些随手做的小工具和时间切片。",
    location: "Shanghai",
    timezone: "Asia/Shanghai",
    avatar: "/avatar.jpg",
    status: "保持好奇，顺手造点好玩的小东西",
  },
  socials: [
    { title: "GitHub", href: "https://github.com/rhSphere", meta: "github.com/rhSphere" },
    { title: "Email", href: "mailto:rhsphere@gmail.com", meta: "rhsphere@gmail.com" },
  ] satisfies LinkItem[],
  timeCapsule: {
    anniversaryStart: "2018-04-11T15:40:00+08:00",
    anniversaryPrefix: "在一起",
    anniversaryDateText: "2018.04.11 15:40",
  },
  labs: [
    {
      title: "时光格子 · Time Grid",
      summary: "把 2018 年至今的每个月与今年的 52 个星期摊开成可交互画布，直观看到走过的刻度与剩余进度。",
      href: "/lab/time-grid/",
      tag: "Interactive",
    },
  ] satisfies LabItem[],
  projects: [
    {
      name: "leetcode-cpp",
      description: "常见数据结构与算法题解的 C++ 实现整理。",
      lang: "C++",
      href: "https://github.com/rhSphere/leetcode-cpp",
    },
    {
      name: "all-netty",
      description: "Netty 异步事件驱动网络模型与协议通信实践。",
      lang: "Java",
      href: "https://github.com/rhSphere/all-netty",
    },
    {
      name: "rocketmq-example",
      description: "分布式消息队列事务消息与可靠性投递验证代码。",
      lang: "Java",
      href: "https://github.com/rhSphere/rocketmq-example",
    },
  ] satisfies ProjectItem[],
  bookmarks: [
    {
      title: "2015 年 8 月 318 川藏线骑行记",
      href: "https://www.cnblogs.com/zjdbupt/p/cycling318-day1.html",
      meta: "骑行游记",
    },
    {
      title: "尼古拉·特斯拉纪录片",
      href: "https://www.bilibili.com/video/av6211226/",
      meta: "Bilibili",
    },
    {
      title: "Song Ba",
      href: "https://www.ouyangsong.com/",
      meta: "友链",
    },
  ] satisfies LinkItem[],
};
