/**
 * 78 張偉特塔羅牌完整資料表（對應 public/assets/cards/ 內實際圖檔）與牌陣配置庫
 */

const MAJOR_ARCANA = [
  ['major_00_fool', '愚者', 'The Fool'],
  ['major_01_magician', '魔術師', 'The Magician'],
  ['major_02_high_priestess', '女祭司', 'The High Priestess'],
  ['major_03_empress', '皇后', 'The Empress'],
  ['major_04_emperor', '皇帝', 'The Emperor'],
  ['major_05_hierophant', '教皇', 'The Hierophant'],
  ['major_06_lovers', '戀人', 'The Lovers'],
  ['major_07_chariot', '戰車', 'The Chariot'],
  ['major_08_strength', '力量', 'Strength'],
  ['major_09_hermit', '隱者', 'The Hermit'],
  ['major_10_wheel_of_fortune', '命運之輪', 'Wheel of Fortune'],
  ['major_11_justice', '正義', 'Justice'],
  ['major_12_hanged_man', '倒吊人', 'The Hanged Man'],
  ['major_13_death', '死神', 'Death'],
  ['major_14_temperance', '節制', 'Temperance'],
  ['major_15_devil', '惡魔', 'The Devil'],
  ['major_16_tower', '高塔', 'The Tower'],
  ['major_17_star', '星星', 'The Star'],
  ['major_18_moon', '月亮', 'The Moon'],
  ['major_19_sun', '太陽', 'The Sun'],
  ['major_20_judgement', '審判', 'Judgement'],
  ['major_21_world', '世界', 'The World']
];

const SUITS = [
  { key: 'wands', zh: '權杖', en: 'Wands' },
  { key: 'cups', zh: '聖杯', en: 'Cups' },
  { key: 'swords', zh: '寶劍', en: 'Swords' },
  { key: 'pentacles', zh: '錢幣', en: 'Pentacles' }
];

const MINOR_RANKS = [
  ['ace', '王牌', 'Ace'],
  ['02', '二', 'Two'],
  ['03', '三', 'Three'],
  ['04', '四', 'Four'],
  ['05', '五', 'Five'],
  ['06', '六', 'Six'],
  ['07', '七', 'Seven'],
  ['08', '八', 'Eight'],
  ['09', '九', 'Nine'],
  ['10', '十', 'Ten'],
  ['page', '侍者', 'Page'],
  ['knight', '騎士', 'Knight'],
  ['queen', '皇后', 'Queen'],
  ['king', '國王', 'King']
];

export const TAROT_DECK = [];

for (const [id, zhName, enName] of MAJOR_ARCANA) {
  TAROT_DECK.push({
    id,
    zhName,
    enName,
    imageUrl: `./assets/cards/${id}.jpg`
  });
}

for (const suit of SUITS) {
  for (const [rKey, rZh, rEn] of MINOR_RANKS) {
    const id = `${suit.key}_${rKey}`;
    TAROT_DECK.push({
      id,
      zhName: `${suit.zh}${rZh}`,
      enName: `${rEn} of ${suit.en}`,
      imageUrl: `./assets/cards/${id}.jpg`
    });
  }
}

/**
 * 完整 10 大偉特塔羅牌陣配置庫（與 .agents/skills/tarot-divination/references/stage2-spread-catalog.md 嚴格對齊）
 * 涵蓋 1 張快速指引、3～5 張日常核心牌陣，以及 5～10 張經典深度牌陣（陰影五芒星、馬蹄鐵、維納斯之愛、塞爾特十字）
 */
export const TAROT_SPREADS = [
  {
    id: 'single_guidance_1',
    name: '單張指引牌陣',
    desc: '聚焦當下最核心的一句行動提醒與心態校準',
    slots: [
      {
        label: '核心指引',
        hint: '針對問題當下最有幫助的視角、方向與態度',
        portrait: { x: 0.0, z: -0.06 },
        landscape: { x: 0.0, z: -0.04 }
      }
    ]
  },
  {
    id: 'time_flow_3',
    name: '時間之流三牌陣',
    desc: '梳理事件的來龍去脈與未來走向',
    slots: [
      {
        label: '過去',
        hint: '影響現況的根源與過往成因',
        portrait: { x: -1.56, z: -0.04 },
        landscape: { x: -1.62, z: -0.04 }
      },
      {
        label: '現在',
        hint: '當下正在經歷的處境與核心能量',
        portrait: { x: 0.0, z: -0.04 },
        landscape: { x: 0.0, z: -0.04 }
      },
      {
        label: '未來',
        hint: '順著目前能量延伸的發展方向',
        portrait: { x: 1.56, z: -0.04 },
        landscape: { x: 1.62, z: -0.04 }
      }
    ]
  },
  {
    id: 'mind_body_spirit_3',
    name: '身心靈三角牌陣',
    desc: '檢視內在思緒、情感渴望與高我指引',
    slots: [
      {
        label: '心智',
        hint: '目前的理性思考、觀念與盲點',
        portrait: { x: -1.12, z: 1.22 },
        landscape: { x: -1.28, z: 0.98 }
      },
      {
        label: '情感',
        hint: '潛意識裡真實的感受與內心渴望',
        portrait: { x: 1.12, z: 1.22 },
        landscape: { x: 1.28, z: 0.98 }
      },
      {
        label: '靈性指引',
        hint: '整合身心後的高維度核心建議',
        portrait: { x: 0.0, z: -1.34 },
        landscape: { x: 0.0, z: -1.02 }
      }
    ]
  },
  {
    id: 'four_elements_4',
    name: '四元素平衡牌陣',
    desc: '從行動、情感、思維、現實四個面向全面剖析',
    slots: [
      {
        label: '火・行動',
        hint: '外在推進力、熱情與直覺動機',
        portrait: { x: 0.0, z: -1.78 },
        landscape: { x: 0.0, z: -1.16 }
      },
      {
        label: '水・情感',
        hint: '情緒流動、直覺感受與人際連結',
        portrait: { x: -1.36, z: 0.04 },
        landscape: { x: -1.58, z: 0.02 }
      },
      {
        label: '風・思維',
        hint: '邏輯判斷、溝通方式與思緒盲區',
        portrait: { x: 1.36, z: 0.04 },
        landscape: { x: 1.58, z: 0.02 }
      },
      {
        label: '土・現實',
        hint: '實際資源、財務與具體落地結果',
        portrait: { x: 0.0, z: 1.84 },
        landscape: { x: 0.0, z: 1.20 }
      }
    ]
  },
  {
    id: 'relationship_mirror_4',
    name: '關係對鏡四牌陣',
    desc: '映照雙方立場、關係課題與未來互動',
    slots: [
      {
        label: '你的狀態',
        hint: '你在這段關係或合作中的真實心態',
        portrait: { x: -1.10, z: -1.32 },
        landscape: { x: -1.24, z: -1.06 }
      },
      {
        label: '對方狀態',
        hint: '對方目前的想法、感受與立場',
        portrait: { x: 1.10, z: -1.32 },
        landscape: { x: 1.24, z: -1.06 }
      },
      {
        label: '關係課題',
        hint: '雙方之間需要跨越的阻礙或功課',
        portrait: { x: -1.10, z: 1.36 },
        landscape: { x: -1.24, z: 1.10 }
      },
      {
        label: '未來走向',
        hint: '關係接下來的整體演變趨勢',
        portrait: { x: 1.10, z: 1.36 },
        landscape: { x: 1.24, z: 1.10 }
      }
    ]
  },
  {
    id: 'two_paths_5',
    name: '二擇一抉擇牌陣',
    desc: '比較兩條道路各自的發展過程與最終結果',
    slots: [
      {
        label: '抉擇核心',
        hint: '面對這個選擇時你最核心的內在動機',
        portrait: { x: 0.0, z: 2.12 },
        landscape: { x: 0.0, z: 1.18 }
      },
      {
        label: '選項 A 過程',
        hint: '踏上道路 A 近期會經歷的變化',
        portrait: { x: -0.88, z: 0.05 },
        landscape: { x: -1.24, z: 0.06 }
      },
      {
        label: '選項 B 過程',
        hint: '踏上道路 B 近期會經歷的變化',
        portrait: { x: 0.88, z: 0.05 },
        landscape: { x: 1.24, z: 0.06 }
      },
      {
        label: '選項 A 結果',
        hint: '選擇道路 A 最終帶來的收穫與局勢',
        portrait: { x: -1.48, z: -2.02 },
        landscape: { x: -2.36, z: -1.06 }
      },
      {
        label: '選項 B 結果',
        hint: '選擇道路 B 最終帶來的收穫與局勢',
        portrait: { x: 1.48, z: -2.02 },
        landscape: { x: 2.36, z: -1.06 }
      }
    ]
  },
  {
    id: 'shadow_work_5',
    name: '陰影探索五牌陣',
    desc: '照見外在面具與內在陰影，打破重複的生命迴圈',
    slots: [
      {
        label: '當下自我',
        hint: '目前身心與現實所處的真實位置',
        portrait: { x: 0.0, z: -2.22 },
        landscape: { x: 0.0, z: -1.26 }
      },
      {
        label: '外在面具',
        hint: '習慣向外界展示或勉強扮演的形象',
        portrait: { x: -1.52, z: -0.36 },
        landscape: { x: -2.06, z: -0.22 }
      },
      {
        label: '內在陰影',
        hint: '潛意識裡逃避、壓抑或不願承認的恐懼與渴望',
        portrait: { x: 1.52, z: -0.36 },
        landscape: { x: 2.06, z: -0.22 }
      },
      {
        label: '核心課題',
        hint: '這段經歷與迴圈正試圖教會你的功課',
        portrait: { x: -0.98, z: 1.76 },
        landscape: { x: -1.18, z: 1.16 }
      },
      {
        label: '成長路徑',
        hint: '帶來療癒與自我整合的下一步心態',
        portrait: { x: 0.98, z: 1.76 },
        landscape: { x: 1.18, z: 1.16 }
      }
    ]
  },
  {
    id: 'horseshoe_7',
    name: '馬蹄鐵七牌陣',
    desc: '針對卡關困局與過渡期，挖掘隱藏變數與破局行動',
    slots: [
      {
        label: '過去影響',
        hint: '事件的起點與累積至今的遠因',
        portrait: { x: -1.70, z: -2.38 },
        landscape: { x: -2.92, z: -1.06 }
      },
      {
        label: '現在狀態',
        hint: '你當下所處的立場與真實局勢',
        portrait: { x: -1.48, z: -0.68 },
        landscape: { x: -1.96, z: -0.26 }
      },
      {
        label: '隱藏因素',
        hint: '尚未察覺的幕後推力或潛在變數',
        portrait: { x: -1.02, z: 0.98 },
        landscape: { x: -1.00, z: 0.52 }
      },
      {
        label: '主要阻礙',
        hint: '目前最核心的難關與卡點',
        portrait: { x: 0.0, z: 2.22 },
        landscape: { x: 0.0, z: 1.12 }
      },
      {
        label: '外在環境',
        hint: '周遭人事物或客觀局勢帶來的牽動',
        portrait: { x: 1.02, z: 0.98 },
        landscape: { x: 1.00, z: 0.52 }
      },
      {
        label: '建議行動',
        hint: '突破目前僵局最務實的行動與心態樞紐',
        portrait: { x: 1.48, z: -0.68 },
        landscape: { x: 1.96, z: -0.26 }
      },
      {
        label: '可能結果',
        hint: '落實建議行動後最可能延伸的發展結局',
        portrait: { x: 1.70, z: -2.38 },
        landscape: { x: 2.92, z: -1.06 }
      }
    ]
  },
  {
    id: 'venus_love_8',
    name: '維納斯之愛牌陣',
    desc: '深度剖析雙方真心、互動張力、潛意識不安與感情未來',
    slots: [
      {
        label: '你的真心',
        hint: '你內心深處對這段感情的真實期待與愛意',
        portrait: { x: -1.68, z: -1.24 },
        landscape: { x: -2.14, z: -0.74 }
      },
      {
        label: '對方真心',
        hint: '對方內心深處對你的真實感受與想法',
        portrait: { x: 1.68, z: -1.24 },
        landscape: { x: 2.14, z: -0.74 }
      },
      {
        label: '你的影響',
        hint: '你在實際相處中帶給這段關係的推進或壓力',
        portrait: { x: -1.68, z: 0.46 },
        landscape: { x: -2.14, z: 0.74 }
      },
      {
        label: '對方影響',
        hint: '對方在實際互動中表現出的態度與行動影響',
        portrait: { x: 1.68, z: 0.46 },
        landscape: { x: 2.14, z: 0.74 }
      },
      {
        label: '外在阻礙',
        hint: '兩人表面爭執或現實層面卡住的阻礙',
        portrait: { x: 0.0, z: 0.54 },
        landscape: { x: 0.0, z: 0.70 }
      },
      {
        label: '潛意識課題',
        hint: '關係背後沒說出口的不安與深層依附課題',
        portrait: { x: 0.0, z: 2.10 },
        landscape: { x: 0.0, z: 2.04 }
      },
      {
        label: '未來趨勢',
        hint: '這段感情接下來的整體演變方向',
        portrait: { x: 0.0, z: -2.58 },
        landscape: { x: 0.0, z: -1.98 }
      },
      {
        label: '感情指引',
        hint: '給你在這段關係中最溫柔務實的行動建議',
        portrait: { x: 0.0, z: -1.02 },
        landscape: { x: 0.0, z: -0.64 }
      }
    ]
  },
  {
    id: 'celtic_cross_10',
    name: '塞爾特十字牌陣',
    desc: '全方位剖析重大人生轉折、潛意識根源、外在環境與最終結果',
    slots: [
      {
        label: '現況核心',
        hint: '你目前身處的核心局勢與主要能量',
        crossBase: true,
        portrait: { x: -0.74, z: -0.36 },
        landscape: { x: -1.10, z: -0.18 }
      },
      {
        label: '交錯挑戰',
        hint: '橫疊於現況之上，眼前正面交鋒的關鍵阻礙或助力',
        crossed: true,
        portrait: { x: -0.74, z: -0.36 },
        landscape: { x: -1.10, z: -0.18 }
      },
      {
        label: '潛意識根源',
        hint: '事件底層尚未察覺的深層心理根基與成因',
        portrait: { x: -0.74, z: 1.84 },
        landscape: { x: -1.10, z: 1.54 }
      },
      {
        label: '近期過去',
        hint: '剛發生並形塑出目前局面的背景脈絡',
        portrait: { x: -1.96, z: -0.36 },
        landscape: { x: -2.52, z: -0.18 }
      },
      {
        label: '意識目標',
        hint: '你頭腦中期盼達成的理想方向與最高可能',
        portrait: { x: -0.74, z: -2.22 },
        landscape: { x: -1.10, z: -1.80 }
      },
      {
        label: '近期未來',
        hint: '接下來幾週至數月即將浮現的新局勢',
        portrait: { x: 0.48, z: -0.36 },
        landscape: { x: 0.32, z: -0.18 }
      },
      {
        label: '自我態度',
        hint: '你面對這件事的主觀心態與所站的位置',
        portrait: { x: 1.82, z: 1.94 },
        landscape: { x: 2.10, z: 1.82 }
      },
      {
        label: '外在環境',
        hint: '周遭他人眼光、家庭職場與客觀環境的影響',
        portrait: { x: 1.82, z: 0.46 },
        landscape: { x: 2.10, z: 0.58 }
      },
      {
        label: '希望與恐懼',
        hint: '內心深處最盼望卻又最害怕發生的投射',
        portrait: { x: 1.82, z: -1.02 },
        landscape: { x: 2.10, z: -0.66 }
      },
      {
        label: '最終結果',
        hint: '匯聚所有內在與外在力量後延伸出的長遠走向',
        portrait: { x: 1.82, z: -2.50 },
        landscape: { x: 2.10, z: -1.90 }
      }
    ]
  }
];

export function pickRandomSpread(excludeId = null) {
  const pool =
    excludeId && TAROT_SPREADS.length > 1
      ? TAROT_SPREADS.filter((s) => s.id !== excludeId)
      : TAROT_SPREADS;
  return pool[Math.floor(Math.random() * pool.length)];
}
