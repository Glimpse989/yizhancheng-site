// 小说展示：目前只有一部真实作品，正文放在 AO3，站内只放节选片段。
// 想换成自己的原创长篇时，把下面这项整块替换，并保留 slug / title / summary 三个字段即可。

const novelsRaw = [
  {
    slug: 'limerence',
    title: 'Limerence',
    subtitle: '「豆腐丝」· 足球 RPF 同人',
    status: '已完结',
    words: '7,505 词',
    updated: '2026-07-01',
    tags: ['同人', 'M/M', '足球 RPF'],
    rated: 'Mature 分级 · 含成人内容，18+ 再看',
    author: 'vanyazhou',
    source: 'Archive of Our Own',
    external: {
      label: '在 AO3 读全文',
      href: 'https://archiveofourown.org/works/87731001',
    },
    // 还没有配图就留 null，页面会跳过配图块，不放占位图
    art: null,
    artCaption: '',
    summary:
      '德国队止步之后，罗伊斯给莱万来美国的消息点了个赞。莱万把这一下当成可以重修旧好的信号，拎着行李箱出现在他门口。一篇在洛杉矶超市里把婚求了的小甜文。',
    excerptNote: '以下为节选片段，全文与后续都在 AO3。',
    excerpt: [
      '「头发剪得可不好看。」莱万许久后才想出这样一句开场白，有了这句话，他顺势摸了摸罗伊斯的头发，「像仙人掌。」',
      '罗伊斯心里一阵不爽，与他分开些距离，一巴掌拍向他的手：「少管我，你也没好看到哪里去。」',
      '还真像带刺的仙人掌。',
      '「我当然不好看，我老了，马尔科，我都快四十岁了。」莱万感叹似的叹口气，没有说好久不见，没有说我很想你，他收回环绕在罗伊斯身边的手臂，「还不知道能再踢多久，我有预感这或许是足球生涯最后阶段，但我很开心，这段时光在开头和末尾都有你的参与。」',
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
