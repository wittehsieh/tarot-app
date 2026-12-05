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
 * 牌陣配置庫（未來可直接由 AI 依問題類型指定 spread.id，目前測試每次隨機抽選一種）
 */
export const TAROT_SPREADS = [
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
        portrait: { x: 0.0, z: 2.06 },
        landscape: { x: 0.0, z: 1.16 }
      },
      {
        label: '選項 A 過程',
        hint: '踏上道路 A 近期會經歷的變化',
        portrait: { x: -0.88, z: 0.06 },
        landscape: { x: -1.24, z: 0.06 }
      },
      {
        label: '選項 B 過程',
        hint: '踏上道路 B 近期會經歷的變化',
        portrait: { x: 0.88, z: 0.06 },
        landscape: { x: 1.24, z: 0.06 }
      },
      {
        label: '選項 A 結果',
        hint: '選擇道路 A 最終帶來的收穫與局勢',
        portrait: { x: -1.48, z: -1.92 },
        landscape: { x: -2.36, z: -1.04 }
      },
      {
        label: '選項 B 結果',
        hint: '選擇道路 B 最終帶來的收穫與局勢',
        portrait: { x: 1.48, z: -1.92 },
        landscape: { x: 2.36, z: -1.04 }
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
