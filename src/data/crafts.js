import chaoxiuMain from '@/assets/images/Intangible-cultural-heritage-techniques/chaoxiu-main.jpg'
import chaoxiuDetail1 from '@/assets/images/Intangible-cultural-heritage-techniques/chaoxiu-detail1.jpg'
import chaoxiuDetail2 from '@/assets/images/Intangible-cultural-heritage-techniques/chaoxiu-detail2.jpg'
import chaoxiuWork from '@/assets/images/Intangible-cultural-heritage-techniques/chaoxiu-work.jpg'
import woodcarvingMain from '@/assets/images/Intangible-cultural-heritage-techniques/woodcarving-main.jpg'
import ceramicsWork1 from '@/assets/images/Intangible-cultural-heritage-techniques/ceramics-work1.jpg'
import ceramicsWork2 from '@/assets/images/Intangible-cultural-heritage-techniques/ceramics-work2.jpg'
import ceramicsWork3 from '@/assets/images/Intangible-cultural-heritage-techniques/ceramics-work3.jpg'
import qianciPanorama from '@/assets/images/Intangible-cultural-heritage-techniques/qianci-panorama.jpg'
import qianciDetail1 from '@/assets/images/Intangible-cultural-heritage-techniques/qianci-detail1.jpg'
import qianciDetail2 from '@/assets/images/Intangible-cultural-heritage-techniques/qianci-detail2.jpg'

// 分类导航（也用于首页跳转 ?craft=xxx）
export const craftTabs = [
  { key: 'all', label: '全部技艺' },
  { key: 'embroidery', label: '潮绣' },
  { key: 'woodcarving', label: '木雕' },
  { key: 'ceramics', label: '枫溪陶瓷' },
  { key: 'qianci', label: '嵌瓷' }
]

export const chaoxiu = {
  en: 'CRAFT 01 · CHAOXIU',
  name: '潮绣技艺',
  tags: ['国家级非遗', '粤绣分支', '历史 1000 余年'],
  desc: '潮绣是中国四大名绣之一粤绣的重要分支，以金线、银线、绒线结合，采用垫高绣法，立体感强，金碧辉煌。传统针法有垫、绣、拼、缀等 200 余种，尤以钉金绣最具特色。',
  features: ['立体垫高绣', '金银线绣', '龙凤题材', '戏剧服饰'],
  gallery: [
    { src: chaoxiuMain, label: '匠人绣制' },
    { src: chaoxiuDetail1, label: '金银线细节' },
    { src: chaoxiuDetail2, label: '垫高绣法' },
    { src: chaoxiuWork, label: '潮绣作品' }
  ]
}

export const woodcarving = {
  en: 'CRAFT 02 · WOODCARVING',
  name: '潮汕木雕',
  tags: ['国家级非遗', '多层镂空', '历史 1200 余年'],
  desc: '潮汕木雕以多层镂空、金漆装饰为特色，题材丰富，包括人物故事、祥禽瑞兽、花卉果品等。雕刻技法有沉雕、浮雕、圆雕、通雕等，尤以多层次镂通雕最为精湛。',
  image: woodcarvingMain,
  caption: '金漆木雕 · 多层镂通',
  tools: [
    { char: '刀', name: '雕刻刀', desc: '斜口修光，勾勒线条' },
    { char: '凿', name: '凿子', desc: '打坯镂空，层层深入' },
    { char: '槌', name: '木槌', desc: '敲击凿柄，掌控力度' }
  ]
}

export const ceramics = {
  en: 'CRAFT 03 · CERAMICS',
  name: '枫溪陶瓷',
  subtitle: '潮州枫溪，中国瓷都的匠心传承',
  works: [
    { image: ceramicsWork1, title: '通花瓷', desc: '薄如纸，细如丝，玲珑剔透' },
    { image: ceramicsWork2, title: '瓷塑', desc: '人物、动物造型栩栩如生' },
    { image: ceramicsWork3, title: '釉上彩', desc: '色彩鲜艳，经久不褪' }
  ],
  process: [
    { step: '01', title: '选土炼泥', desc: '精选高岭土，经多道工序炼制' },
    { step: '02', title: '拉坯成型', desc: '手工拉坯，匠人匠心' },
    { step: '03', title: '雕刻装饰', desc: '精细雕刻，图案精美' },
    { step: '04', title: '上釉烧制', desc: '高温窑变，成就精品' }
  ]
}

export const qianci = {
  en: 'CRAFT 04 · QIANCI',
  name: '嵌瓷艺术',
  tags: ['国家级非遗', '潮汕建筑装饰', '俗称“贴饶”'],
  desc: '潮汕嵌瓷，俗称“贴饶”或“扣饶”，是潮汕地区独特的建筑装饰工艺。将彩色瓷片剪裁、镶嵌成各种图案，装饰于祠堂、庙宇的屋脊、檐下，历经风雨而不褪色。',
  uses: ['屋脊装饰', '垂带装饰', '檐下墙壁', '照壁'],
  panorama: qianciPanorama,
  details: [
    { image: qianciDetail1, caption: '人物故事' },
    { image: qianciDetail2, caption: '花卉纹样' }
  ]
}
