// 小说展示：目前只有一部真实作品，正文放在 AO3，站内只放节选片段。
// 想换成自己的原创长篇时，把下面这项整块替换，并保留 slug / title / summary 三个字段即可。

const novelsRaw = [
  {
    slug: 'Christmas Eve',
    title: 'Christmas Eve',
    subtitle: '「胡花」· 足球 RPF 同人',
    status: '已完结',
    words: '4,323 Words',
    updated: '2026-07-01',
    tags: ['同人', 'M/M', '足球 RPF'],
    rated: '无存档警告适用',
    author: 'Aronon7',
    source: 'Archive of Our Own',
    external: {
      label: '在 AO3 登陆后读全文',
      href: 'https://archiveofourown.org/works/17119016/chapters/96050167#workskin',
    },
    // 还没有配图就留 null，页面会跳过配图块，不放占位图
    art: null,
    artCaption: '',
    summary:
      '本尼迪克特.赫韦德斯转会莫斯科火车头后，马茨.胡梅尔斯在那年的圣诞节收到了一个surprise。',
    excerptNote: '本作品为虚构演绎，请勿上升现实真人。',
    excerpt: [
      '胡梅尔斯手指在发送图标上犹豫了一下，还是将对话框内的字母一一删除了。',
      '看着屏幕上两人少年时的合影渐渐地暗下去，他轻声笑了笑',
      '「圣诞快乐，贝尼。」胡梅尔斯抱着礼物盒，隔着围巾呼出一团白气，然后站在台阶上，看着纷纷扬扬飘起的大雪淹没他来时的路。',
    ],
  },
];

// 按「更新于」倒序：改了 updated，小说集列表和首页「最近在写的」会跟着换
export const novels = [...novelsRaw].sort((a, b) =>
  String(b.updated || '').localeCompare(String(a.updated || ''))
);

export function getNovel(slug) {
  return novels.find((n) => n.slug === slug);
}

export function nextNovel(slug) {
  const i = novels.findIndex((n) => n.slug === slug);
  if (i === -1 || novels.length < 2) return { prev: null, next: null };
  return {
    prev: novels[(i - 1 + novels.length) % novels.length],
    next: novels[(i + 1) % novels.length],
  };
}
