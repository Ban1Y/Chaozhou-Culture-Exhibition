import yinggePerformance from '@/assets/images/folk-activities/yingge-performance.jpg'
import yinglaoyeParade from '@/assets/images/folk-activities/yinglaoye-parade.jpg'
import chaozhouOpera from '@/assets/images/folk-activities/chaozhou-opera.jpg'
import midAutumnTower from '@/assets/images/folk-activities/mid-autumn-tower.jpg'
import kungfuTea from '@/assets/images/folk-activities/kungfu-tea-ceremony.jpg'
import dragonBoat from '@/assets/images/folk-activities/dragon-boat.jpg'
import winterSacrifice from '@/assets/images/folk-activities/winter-sacrifice.jpg'
import drumTeam from '@/assets/images/folk-activities/drum-team.jpg'
import newYearMarket from '@/assets/images/folk-activities/new-year-market.jpg'

// 分类元信息：主题色系（低饱和底 + 深色字），不再使用 Element 默认色
export const activityTypes = {
  festival: { label: '节庆类', color: '#9c3a2f', soft: 'rgba(181, 56, 46, 0.1)' },
  worship: { label: '祭祀类', color: '#2f5d62', soft: 'rgba(47, 93, 98, 0.12)' },
  performance: { label: '表演类', color: '#8f6a2e', soft: 'rgba(201, 160, 99, 0.18)' },
  life: { label: '生活类', color: '#5c534c', soft: 'rgba(92, 83, 76, 0.12)' }
}

export const typeMeta = (type) =>
  activityTypes[type] || { label: '其他', color: '#5c534c', soft: 'rgba(92, 83, 76, 0.12)' }

export const activities = [
  {
    id: 1,
    title: '英歌舞表演',
    description: '被誉为“中华战舞”的潮汕传统舞蹈，刚劲有力，气势磅礴。',
    type: 'performance',
    image: yinggePerformance,
    time: '春节、元宵期间',
    location: '潮汕各地乡村',
    isHot: true,
    detail:
      '英歌舞融舞蹈、武术与戏剧于一体，舞者脸画脸谱、手持短槌，随锣鼓节奏对击而舞。队伍常以“前棚”武舞与“后棚”小戏组成，在春节、元宵的游神赛会中沿街行进，是潮汕人勇武精神的象征。'
  },
  {
    id: 2,
    title: '营老爷游神',
    description: '潮汕最盛大的民间游神活动，祈求合境平安，场面宏大热闹。',
    type: 'worship',
    image: yinglaoyeParade,
    time: '农历正月',
    location: '潮汕各乡村',
    isHot: true,
    detail:
      '“营老爷”即游神。各村将庙中神像请出，由青壮年抬着巡游乡里，沿途设香案祭拜，伴有锣鼓队、标旗队与英歌舞，祈愿风调雨顺、合境平安。'
  },
  {
    id: 3,
    title: '潮剧演出',
    description: '潮汕地方戏曲，唱腔优美，表演细腻，具有浓厚地方特色。',
    type: 'performance',
    image: chaozhouOpera,
    time: '节庆日、神诞日',
    location: '戏台、文化广场',
    isHot: false,
    detail:
      '潮剧以潮州方言演唱，行当齐全，唱腔委婉。逢神诞、节庆，乡村戏台常连演数夜，是潮汕人共同的听觉记忆。'
  },
  {
    id: 4,
    title: '中秋烧塔',
    description: '中秋夜用砖瓦垒塔焚烧，象征丰收和吉祥。',
    type: 'festival',
    image: midAutumnTower,
    time: '农历八月十五',
    location: '潮汕乡村广场',
    isHot: false,
    detail:
      '中秋夜，人们以砖瓦垒成瓦塔，填入柴草点燃。塔身通红、火星飞溅，寓意日子红火、五谷丰登，是潮汕中秋最具画面感的习俗之一。'
  },
  {
    id: 5,
    title: '工夫茶道',
    description: '潮汕特有的茶文化，讲究茶具、水质与冲泡技艺。',
    type: 'life',
    image: kungfuTea,
    time: '日常、待客时',
    location: '家庭、茶室',
    isHot: true,
    detail:
      '“茶三酒四”，三个小杯围成一圈，高冲低斟、关公巡城、韩信点兵。一泡工夫茶，泡出的是潮汕人的待客之道与精致生活。'
  },
  {
    id: 6,
    title: '端午赛龙舟',
    description: '端午节期间举行的龙舟竞赛活动，祈求风调雨顺。',
    type: 'festival',
    image: dragonBoat,
    time: '农历五月初五',
    location: '江河湖泊',
    isHot: false,
    detail:
      '端午前后，潮汕水乡龙舟竞渡，鼓点密集、桨影翻飞。岸边乡民呐喊助威，赛后还有吃“龙舟饭”的传统。'
  },
  {
    id: 7,
    title: '冬至祭祖',
    description: '冬至日祭拜祖先，表达对先人的缅怀和敬仰。',
    type: 'worship',
    image: winterSacrifice,
    time: '冬至日',
    location: '祠堂、家中',
    isHot: false,
    detail: '潮汕有“冬至大过年”之说。这一天阖族祭祖、全家团聚，吃一碗甜汤圆，寓意添岁团圆。'
  },
  {
    id: 8,
    title: '潮汕锣鼓队',
    description: '传统锣鼓表演，节奏明快，气氛热烈。',
    type: 'performance',
    image: drumTeam,
    time: '节庆、喜事',
    location: '街头、广场',
    isHot: false,
    detail:
      '大锣、大鼓、苏锣、深波等乐器合奏，声震四野。游神、喜庆、开业都少不了锣鼓队开道，是潮汕节庆的“声音底色”。'
  },
  {
    id: 9,
    title: '年货市集',
    description: '春节前的传统市集，售卖年货、美食、手工艺品。',
    type: 'life',
    image: newYearMarket,
    time: '农历腊月',
    location: '城镇集市',
    isHot: false,
    detail:
      '腊月里的墟市最是热闹：红桃粿、卤鹅、糖葱薄饼、春联灯笼一应俱全，人们置办年货，也把年味带回家。'
  }
]

// 按分类计数，供筛选栏自动展示（不再写死数量）
export const countByType = (type) =>
  type === 'all' ? activities.length : activities.filter((a) => a.type === type).length
