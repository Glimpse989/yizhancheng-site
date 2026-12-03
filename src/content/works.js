const BASE = '/assets/images/';

export const categories = ['全部', '色彩练习', '造型练习', '构图练习', '日常打卡'];

const byDateDesc = (a, b) => String(b.date).localeCompare(String(a.date));

const worksRaw = [
  {
    slug: 'window-oranges',
    title: '窗台上的两个橙子',
    category: '色彩练习',
    medium: '数位板 · 2400 × 3000 px',
    size: '2400 × 3000 px',
    spent: '约 3 小时，分了两个晚上',
    date: '2026-11-20',
    cover: `${BASE}work-oranges.jpg`,
    alt: '数位板绘画：两个橙子放在浅色木窗台上，左侧有晨光和长影',
    oneLine: '第一次敢让颜色自己化开，而不是一笔一笔去填。',
    featured: true,
    body: [
      { t: 'p', x: '这两个橙子在窗台上放了三天，本来是要吃的。第三天早上光斜进来，橙子边缘亮得像有一层糖，我把画布开好就没再动它们。' },
      { t: 'p', x: '起稿很快，二十分钟。真正难的是上色：橙子那一块我改了六次，前五次都太红，像熟过头的番茄。第六次在暗部里加了一点点土黄，才对了。' },
      { t: 'quote', x: '老师说我最大的问题是「不敢留白」。这张我逼着自己把桌面上半截空着，到现在看还是有点心慌。' },
      { t: 'p', x: '影子原本压得更黑，后来把那一层的透明度调到四成，反而像早上的光。这是我第一次发现，画错的地方可以回头改，不一定要重来。' },
      { t: 'img', src: `${BASE}work-desk-lamp.jpg`, caption: '画这张那几天的桌面，晚上十一点的样子。' },
      { t: 'p', x: '现在它是我的手机壁纸。有人说看不出哪两个是橙子哪两个是影子，我说那正好。' },
    ],
  },
  {
    slug: 'apple-three-lights',
    title: '一个苹果的三种光',
    category: '造型练习',
    medium: '铅笔 · 素描纸',
    size: 'A4',
    spent: '约 90 分钟',
    date: '2026-11-08',
    cover: `${BASE}work-apple-studies.jpg`,
    alt: '铅笔素描：同一个苹果在三种不同光线下画了三次，纸上留有起稿线和橡皮痕',
    oneLine: '同一个苹果，画三遍才知道自己一直在猜光从哪来。',
    featured: false,
    body: [
      { t: 'p', x: '给自己定的练习是同一个物体画三次，早上、中午、晚上各一次。我以为会很快，结果三张完全不像同一个苹果。' },
      { t: 'p', x: '早上的那张最亮，我下手太轻，整张灰成一片；中午那张我用力过猛，苹果变成了铁球；晚上那张最好，因为台灯只有一个方向，阴影清楚得不用猜。' },
      { t: 'p', x: '留着的起稿线有点乱，我没擦。擦了就看不出自己当时在犹豫哪里了。' },
      { t: 'quote', x: '光影不是画出来的，是看出来的。我看了三遍才看懂一句这么简单的话。' },
    ],
  },
  {
    slug: 'rainy-alley',
    title: '雨天的巷口',
    category: '构图练习',
    medium: '数位板 · 3000 × 3600 px',
    size: '3000 × 3600 px',
    spent: '约 5 小时，画了两天',
    date: '2026-10-27',
    cover: `${BASE}work-rainy-alley.jpg`,
    alt: '数位板绘画：雨天的窄巷，赭石色墙面与湿润反光的地面',
    oneLine: '画到一半全画糊了，反而像下过雨。',
    featured: true,
    body: [
      { t: 'p', x: '这张是我目前画得最大的一张，也是第一张画到一半想删掉的。第二天重新打开，看到那块没收拾干净的灰，突然觉得挺对。' },
      { t: 'p', x: '巷子是我常走的一条，我拍了照片，但没照着描。我把它记成三块颜色：上面的墙是暖的，中间的门是冷的，脚下的地是湿的。先铺这三块，其他都往上加。' },
      { t: 'p', x: '右下那团是笔刷的湿边开太大晕开的，本来想擦掉，后来发现它刚好是那摊积水。' },
      { t: 'quote', x: '湿画法的笔刷最像一个不讲道理的朋友：你要它往东，它偏往西，但你多看两眼，往西也挺好看。' },
    ],
  },
  {
    slug: 'old-vase',
    title: '家里的旧花瓶',
    category: '色彩练习',
    medium: '数位板 · 2000 × 2500 px',
    size: '2000 × 2500 px',
    spent: '约 2 小时',
    date: '2026-10-15',
    cover: `${BASE}work-vase-study.jpg`,
    alt: '数位板绘画：青瓷花瓶插着干花，暖米色墙面与桌面',
    oneLine: '第一次把「灰」画成了颜色，而不是脏。',
    featured: false,
    body: [
      { t: 'p', x: '瓶子是家里用了很多年的青瓷瓶，插着去年中秋的干花，早就脆了，一直没扔。' },
      { t: 'p', x: '数位板最大的好处是能回头改。瓶身反光那块原本是纯白，我压了一点灰绿进去，一下就站住了。' },
      { t: 'p', x: '右下角那块是我手滑，笔尖蹭上去的。没擦。' },
    ],
  },
  {
    slug: 'morandi-copy',
    title: '临摹：莫兰迪的灰',
    category: '色彩练习',
    medium: '数位板 · 1800 × 2400 px',
    size: '1800 × 2400 px',
    spent: '约 4 小时',
    date: '2026-09-30',
    cover: `${BASE}work-morandi-copy.jpg`,
    alt: '数位板临摹：几只瓶罐聚在一起，尘灰、米白与褪色橄榄绿的静物',
    oneLine: '临摹不是为了像，是为了搞清楚别人为什么这么放。',
    featured: false,
    body: [
      { t: 'p', x: '第一次临摹，我选了几只最简单的瓶子，因为它们看起来「没什么可画的」。画完才知道最难的就是没什么可画的。' },
      { t: 'p', x: '他的画里几乎没有纯色，全是灰，但灰和灰之间差得很细。我调出来的灰一开始全是泥，后来学会先定一个暖灰，再往里加一点点冷绿。' },
      { t: 'p', x: '摆位我也照着学：三个瓶子不要排成一条线，中间那个稍微往后一点，画面就松了。' },
      { t: 'quote', x: '临完这张，我看我家厨房的眼神都变了。' },
    ],
  },
  {
    slug: 'a-glass-of-water',
    title: '夏天的一杯水',
    category: '日常打卡',
    medium: '铅笔 · 速写本',
    size: 'A5',
    spent: '约 20 分钟',
    date: '2026-09-12',
    cover: `${BASE}work-glass-of-water.jpg`,
    alt: '铅笔速写：桌上的一杯水，线条简练，纸面大量留白',
    oneLine: '二十分钟，一杯水，画歪了三条线。',
    featured: false,
    body: [
      { t: 'p', x: '那天很热，我在等外卖，随手画的。速写本一直放在桌上，这是我第一次觉得它有用——不用开机，拿起笔就行。' },
      { t: 'p', x: '杯口最难，椭圆我总是画不圆。这张我画了两次杯口，第一次的线还留在纸上。' },
      { t: 'p', x: '现在我会刻意留二十分钟画点小东西，不为了画好，只为了手不生。' },
    ],
  },
  {
    slug: 'desk-lamp-at-night',
    title: '十一点的台灯',
    category: '日常打卡',
    medium: '数位板 · 2000 × 2500 px',
    size: '2000 × 2500 px',
    spent: '约 2 小时',
    date: '2026-08-29',
    cover: `${BASE}work-desk-lamp.jpg`,
    alt: '数位板绘画：夜里亮着的台灯，暖光落在速写本与杯子上',
    oneLine: '灯亮着的那块地方，是家里我最喜欢的角落。',
    featured: true,
    body: [
      { t: 'p', x: '晚上十一点以后家里安静下来，我就在这张桌子上画一小时。' },
      { t: 'p', x: '深色我没有用纯黑，是用偏暖的深褐，比纯黑柔和。灯光那圈先把笔刷透明度降下来铺一层，再叠一点暖黄，让它自己化开。' },
      { t: 'p', x: '画完发现杯子画得太靠边了，用裁剪工具切掉一点反而更好。这是我第一次主动裁自己的画。' },
    ],
  },
  {
    slug: 'unfinished-hand',
    title: '还没画完的手',
    category: '造型练习',
    medium: '铅笔 · 素描纸',
    size: 'A4',
    spent: '还差两笔',
    date: '2026-08-16',
    cover: `${BASE}work-unfinished-hand.jpg`,
    alt: '铅笔素描：一只左手，前三根手指已画完，后两根只剩辅助线',
    oneLine: '画到小指就停了，因为突然不敢下笔。',
    featured: false,
    body: [
      { t: 'p', x: '手是最难画的，我一直不敢画。这张是照着自己的左手画的，摆姿势摆到手臂发酸。' },
      { t: 'p', x: '前三根手指花了两个小时，小指和无名指我停在了辅助线上。不是因为画不动，是因为画到这里突然很怕把它画坏。' },
      { t: 'quote', x: '后来想，怕画坏这件事本身就是个问题。所以这张就先这么放着，等我哪天不怕了再补。' },
    ],
  },
];

// 日期就是顺序：改任何一件的 date，作品集、首页首屏、详情页的上下篇都会跟着重排
export const works = [...worksRaw].sort(byDateDesc);

export function getWork(slug) {
  return works.find((w) => w.slug === slug) || null;
}

export function neighbours(slug) {
  const i = works.findIndex((w) => w.slug === slug);
  return {
    prev: i > 0 ? works[i - 1] : null,
    next: i >= 0 && i < works.length - 1 ? works[i + 1] : null,
  };
}

export const featuredWorks = works.filter((w) => w.featured);
