import cardMeaningsZh from './cardMeaningsZh.json';
import { TAROT_SPREADS } from './spreads.js';

/**
 * 78 張偉特塔羅真實牌面視覺意象庫（純繁體中文，無任何外語混雜，嚴格對應真實 RWS 卡牌構圖）
 */
const RWS_VISUAL_DETAILS_ZH = {
  'The Fool': {
    element: '懸崖邊手捻白玫瑰的旅人',
    scene: '畫面中的年輕人抬頭望向晴朗天空、腳步輕快地走到崖邊，腳邊的小白狗興奮躍起像在提醒他注意腳下'
  },
  'The Magician': {
    element: '高舉魔杖與一手指地的手勢',
    scene: '魔術師一手指天、一手指地，面前桌上同時擺齊了權杖、聖杯、寶劍與錢幣四種元素器物'
  },
  'The High Priestess': {
    element: '黑白雙柱間的石榴帷幕與卷軸',
    scene: '女祭司靜坐於黑白雙柱之間，腿上捧著半掩的智慧卷軸，身後帷幕遮住了深邃的潛意識水域'
  },
  'The Empress': {
    element: '金黃麥田與軟墊上的豐饒身影',
    scene: '皇后斜倚在柔軟抱枕上，身邊環繞著成熟飽滿的金黃麥穗與潺潺溪流，頭戴十二星冠'
  },
  'The Emperor': {
    element: '羊頭石座與盔甲長袍',
    scene: '皇帝端坐在刻有公羊頭的方正石製寶座上，紅袍下穿著堅實盔甲，手握象徵秩序的權杖'
  },
  'The Hierophant': {
    element: '石柱殿堂前交叉的雙把鑰匙',
    scene: '教皇端坐於高聳石柱間舉手祝福，台階下放著兩把交叉的鑰匙，兩名隨侍正仰頭傾聽指引'
  },
  'The Lovers': {
    element: '雲端天使祝福下的對望雙人',
    scene: '一對男女赤誠相對，上方雲層中的大天使張開雙臂降下祝福，身後分別立著果樹與火焰樹'
  },
  'The Chariot': {
    element: '一黑一白兩隻人面獅身獸',
    scene: '身披星辰戰甲的馭者站在戰車上，面前一黑一白兩隻獅身獸方向不同，他卻不靠韁繩而是以意志統合前行'
  },
  'Strength': {
    element: '輕撫獅顎的溫柔雙手',
    scene: '白衣女子沒有拿任何武器，只是帶著平靜微笑輕輕撫著雄獅的下顎，頭頂浮現無限符號'
  },
  'The Hermit': {
    element: '雪山孤峰上舉起的六芒星提燈',
    scene: '披著灰袍的老者獨自站在寂靜山頂，手裡的提燈只照亮腳前幾步，卻足以在夜色中引路'
  },
  'Wheel of Fortune': {
    element: '雲端轉動的巨輪與四角生靈',
    scene: '巨大的命運之輪懸在半空緩緩轉動，輪緣有起有落，四角雲端上的生靈卻依然安穩地捧書閱讀'
  },
  'Justice': {
    element: '端平的金秤與筆直向上的雙刃劍',
    scene: '正義女神正對前方不偏不倚，一手高舉雙刃長劍看清真相，一手穩穩提著衡量得失的天秤'
  },
  'The Hanged Man': {
    element: '倒懸樹幹卻泛著寧靜光暈的臉龐',
    scene: '男子單腳倒掛在發芽的樹幹上，雙手背在身後，臉上卻沒有痛苦，反而散發平靜透徹的金色光暈'
  },
  'Death': {
    element: '黑旗白馬與遠方升起的朝陽',
    scene: '披甲騎士騎著白馬緩步走過大地，而在遠方兩座高塔之間，一輪金黃太陽正緩緩升起'
  },
  'Temperance': {
    element: '雙杯之間斜向流動的水流',
    scene: '長翅天使一腳踏在岸邊石上、一腳浸入水中，雙手間兩個金杯的水流平穩交融卻一滴未灑'
  },
  'The Devil': {
    element: '頸上寬鬆未鎖死的鐵鍊',
    scene: '一對男女站在惡魔底座前看似受困，但仔細看他們脖子上的鎖鍊其實非常寬鬆，隨時都能自己取下'
  },
  'The Tower': {
    element: '閃電劈開的高塔與墜落的皇冠',
    scene: '一道突如其來的閃電震落了高塔頂端的金冠，黑夜裡火星四散，原本封閉的舊高牆瞬間裂開'
  },
  'The Star': {
    element: '夜空八芒大星與注入池水的雙壺',
    scene: '星空下的女子單膝跪在岸邊，將一壺水倒入池中、另一壺澆灌大地，頭頂閃耀著溫暖明亮的八芒星'
  },
  'The Moon': {
    element: '雙塔小徑與水邊浮出的螯蝦',
    scene: '朦朧月光下蜿蜒小徑通往遠方雙塔，池邊的螯蝦剛爬上岸，狼與狗正對著月亮低鳴'
  },
  'The Sun': {
    element: '向日葵花牆前騎白馬的孩童',
    scene: '燦爛巨大的太陽照耀全場，圍牆上盛開著金黃向日葵，騎在白馬上的孩童張開雙臂毫無防備地歡笑'
  },
  'Judgement': {
    element: '雲端號角聲中張開雙臂的人群',
    scene: '天使自雲端吹響號角，下方的人們紛紛抬頭張開雙臂，像聽見內心深處久違的召喚而甦醒'
  },
  'The World': {
    element: '翠綠桂冠花環中輕盈起舞的身影',
    scene: '女子手持雙杖在橢圓形綠葉花環中央自在起舞，四周雲端守護著象徵圓滿整合的四象生靈'
  },

  // 權杖牌組 (Wands)
  'Ace of Wands': {
    element: '雲中伸出握著新芽木杖的手',
    scene: '一隻手從雲端穩穩握住粗壯木杖，杖身正冒出鮮綠嫩葉，遠方山巒與城堡清晰可見'
  },
  'Two of Wands': {
    element: '城垛上捧著地球儀遠眺的身影',
    scene: '紅袍男子站在高處城牆邊，一手握著權杖、一手托著小小的地球儀望向遼闊海面，另一支杖還固定在牆上'
  },
  'Three of Wands': {
    element: '金色海灣上緩緩航行的船隻',
    scene: '男子背對畫面站在崖上望向金黃色的大海，海面上已有船隻揚帆遠航，三根權杖穩穩立在身旁'
  },
  'Four of Wands': {
    element: '鮮花果實編織的四柱慶典花棚',
    scene: '四根立起的權杖掛滿繁茂花環，花棚後方人們高舉花束歡呼迎接，遠處是安穩溫暖的城鎮'
  },
  'Five of Wands': {
    element: '五名青年交錯揮舞的長杖',
    scene: '五個穿著不同色衣物的年輕人各自舉起長杖交錯碰撞，場面熱鬧紛亂卻更像切磋較勁而非死鬥'
  },
  'Six of Wands': {
    element: '戴著桂冠騎白馬凱旋的騎士',
    scene: '頭戴勝利桂冠的男子騎在披著綠毯的白馬上，高舉掛著花環的權杖，身旁隨行眾人紛紛仰望祝賀'
  },
  'Seven of Wands': {
    element: '站在高處迎擊下方六根長杖的身影',
    scene: '男子站在較高的土坡上雙手握杖防守，下方伸出六根權杖逼近，他腳上一雙鞋甚至還不同樣式卻寸步不讓'
  },
  'Eight of Wands': {
    element: '晴空中齊刷刷斜飛落地的八根長杖',
    scene: '畫面沒有任何人物阻擋，八根長出新芽的權杖在開闊天空中朝同一方向高速飛馳、即將落地'
  },
  'Nine of Wands': {
    element: '頭纏繃帶仍緊握長杖回望的守衛',
    scene: '頭上纏著白色繃帶的男子雙手扶杖站立，身後整齊排開八根權杖築成防線，眼神帶著疲憊與戒備'
  },
  'Ten of Wands': {
    element: '彎腰抱緊十根沉重木杖前行的背影',
    scene: '男子雙手死死抱住整整十根長杖低頭前行，木杖幾乎遮住了他的視線，而前方不遠處就是城鎮屋舍'
  },
  'Page of Wands': {
    element: '荒漠中雙手扶杖仰望嫩芽的少年',
    scene: '身穿火蜥蜴圖騰外衣的年輕侍者站在開闊沙地上，雙手握著比自己還高的權杖，專注凝視杖頭新芽'
  },
  'Knight of Wands': {
    element: '紅鬃駿馬騰空躍起的火紅騎士',
    scene: '披著火焰羽毛戰袍的騎士策馬高高躍起，手舉發芽權杖蓄勢狂奔，充滿按捺不住的行動熱力'
  },
  'Queen of Wands': {
    element: '向日葵與寶座前靜坐的黑貓',
    scene: '皇后一持向日葵、一握權杖端坐獅紋寶座，神情明朗自信，腳邊端坐著一隻沉穩靈敏的黑貓'
  },
  'King of Wands': {
    element: '火蜥蜴披風與側身前傾的君王',
    scene: '身穿火紅長袍的國王握著開葉權杖，身體微向前傾、目光果決地望向遠方，隨時準備親自號令出發'
  },

  // 聖杯牌組 (Cups)
  'Ace of Cups': {
    element: '五道清泉湧出蓮花池的滿溢金杯',
    scene: '雲端伸出的手托起純金聖杯，五道清澈水柱自杯口湧入滿開睡蓮的池塘，白鴿正銜著祝福落下'
  },
  'Two of Cups': {
    element: '舉杯相對與上方雙蛇雙翼徽記',
    scene: '一對男女平等地伸手交換金杯，兩人上方浮現象徵交融與治癒的雙蛇獅子雙翼標誌'
  },
  'Three of Cups': {
    element: '豐收瓜果間高舉酒杯共舞的三人',
    scene: '三名女子圍成一圈把金杯高高舉向空中，腳邊鋪滿南瓜與葡萄果實，洋溢著自在分享的暖意'
  },
  'Four of Cups': {
    element: '樹下雙臂交叉低頭與雲中遞出的第四杯',
    scene: '青年抱胸坐在樹下盯著地上三個杯子發呆，身旁雲端明明伸出一隻手遞來第四只金杯，他卻還沒抬頭看見'
  },
  'Five of Cups': {
    element: '倒下的三只酒杯與身後仍立著的兩只杯',
    scene: '披著黑斗篷的身影低頭凝視面前翻倒流散的三只杯子，卻暫時背對了身後依然完好立著的兩只杯與通往對岸的石橋'
  },
  'Six of Cups': {
    element: '老庭園裡遞出插滿白花聖杯的孩童',
    scene: '溫暖寧靜的古老庭院裡，較年長的孩子彎腰把裝著白色花朵的金杯輕輕遞給年幼的夥伴'
  },
  'Seven of Cups': {
    element: '雲霧中浮現裝著各色幻象的七只杯',
    scene: '黑影背對鏡頭仰望半空濃雲，七只聖杯裡分別浮出城堡、珠寶、桂冠、巨龍與蒙紗人影，令人眼花撩亂'
  },
  'Eight of Cups': {
    element: '月夜裡轉身走向山嶺的紅衣背影',
    scene: '紅衣人拄著木杖在夜色中獨自往高處山路走去，身後整齊疊放著八只金杯，中間卻留有一道明顯缺口'
  },
  'Nine of Cups': {
    element: '弧形長桌上整齊排開的九只金杯',
    scene: '衣著體面的男子雙臂抱胸安坐長凳，臉上帶著滿意微笑，身後高桌弧形陳列著九只閃亮金杯'
  },
  'Ten of Cups': {
    element: '橫跨天際的十杯彩虹與相擁的家人',
    scene: '十只金杯排列在七彩長虹之上，下方綠地上的伴侶張開雙臂仰望天空，兩個孩子在一旁牽手歡跳'
  },
  'Page of Cups': {
    element: '聖杯口探出頭對望的小藍魚',
    scene: '身穿荷葉花紋藍衣的年輕侍者站在海浪邊，手裡捧著的金杯竟探出一條小魚，他正帶著驚奇溫柔地看著牠'
  },
  'Knight of Cups': {
    element: '白馬上平穩托舉金杯緩步前行的騎士',
    scene: '頭盔與靴跟帶有羽翼的騎士騎著優雅白馬，沒有疾馳衝刺，而是平穩溫柔地將手中的聖杯向前遞出'
  },
  'Queen of Cups': {
    element: '水岸貝殼寶座上雙手珍視的華麗有蓋聖杯',
    scene: '皇后坐在浪花輕拍的岸邊石座上，雙手捧著唯一一只蓋上精緻頂蓋的聖杯靜靜端詳，神情深邃柔和'
  },
  'King of Cups': {
    element: '翻湧海浪中央卻穩如磐石的寶座',
    scene: '國王的石座立在波濤起伏的大海中央，遠處船隻與游魚翻騰，他卻神態自若地握著金杯與權杖'
  },

  // 寶劍牌組 (Swords)
  'Ace of Swords': {
    element: '刺穿皇冠並懸著橄欖枝的筆直銀劍',
    scene: '雲中伸出的手緊握雙刃長劍直指蒼穹，劍尖穿過金色皇冠，兩側垂掛著象徵和平與勝利的枝葉'
  },
  'Two of Swords': {
    element: '蒙著雙眼於胸前交叉雙劍的女子',
    scene: '白衣女子蒙著雙眼坐在暗夜海岸的石椅上，雙手各持一柄長劍在胸前交叉護住心口，身後是暗礁與海面'
  },
  'Three of Swords': {
    element: '烏雲暴雨下穿過紅心的三把長劍',
    scene: '灰暗雲層降下密集雨絲，三把長劍交錯穿過鮮紅的心，將原本藏在心底的情緒傷口直接攤在眼前'
  },
  'Four of Swords': {
    element: '彩繪玻璃窗下雙手合十靜臥的石雕騎士',
    scene: '教堂彩窗柔和的光線下，騎士雙手合十平躺在石台休憩，牆上掛著三把劍，身側留有一把備用之劍'
  },
  'Five of Swords': {
    element: '抱著三把劍回頭冷笑的身影與遠處離去的兩人',
    scene: '前景男子獨自收攏了五把劍、嘴角帶著一絲複雜神情，而後方兩人正低頭落寞地走向水邊，天際雲層翻亂'
  },
  'Six of Swords': {
    element: '插著六把劍緩緩駛向平靜水面的渡船',
    scene: '船夫撐篙載著披斗篷的母子渡河，船右側水花湍急，而船頭朝向的遠方水域卻格外平靜開闊'
  },
  'Seven of Swords': {
    element: '抱走五把劍卻頻頻回頭張望的腳步',
    scene: '男子躡手躡腳從營帳旁抱走五把劍，地上還留著兩把沒帶走，他邊走邊回頭看向身後的營地'
  },
  'Eight of Swords': {
    element: '泥濘水窪旁被白布纏繞與八劍圍繞的身影',
    scene: '紅衣女子蒙著眼站在八把插地的長劍旁看似受困，但她雙腳並沒有被綁住，前方其實仍留有走出去的空隙'
  },
  'Nine of Swords': {
    element: '暗夜床頭雙手掩面與牆上橫列的九把劍',
    scene: '深沉黑夜裡一人從床上驚坐而起、雙手掩面，身後黑牆上水平懸著九把沉甸甸的長劍，像揮之不去的思緒'
  },
  'Ten of Swords': {
    element: '暗夜盡頭海平線上泛起的金黃曙光',
    scene: '雖然地上身影背負十把長劍象徵一段煎熬走到終點，但遠方漆黑天幕下已清楚亮起一道平靜溫暖的金色晨光'
  },
  'Page of Swords': {
    element: '疾風雲朵間雙手舉劍警覺回望的少年',
    scene: '年輕侍者站在起伏高地上雙手握劍斜舉，髮絲與樹梢被風吹動，眼神機敏地回望觀察四周動靜'
  },
  'Knight of Swords': {
    element: '逆風策馬高舉長劍疾馳而出的騎士',
    scene: '騎士伏身策馬全速向前衝刺，高舉的長劍劃破狂風與飛雲，連一旁的樹冠都被強勁氣勢吹彎'
  },
  'Queen of Swords': {
    element: '雲海高座上筆直立劍並伸出左手的皇后',
    scene: '皇后側坐於高空石座之上，右手長劍筆直朝天毫不偏斜，左手卻溫和向前微張，兼具清晰界線與傾聽空間'
  },
  'King of Swords': {
    element: '蝴蝶寶座上正面凝視並微斜長劍的君王',
    scene: '身穿藍紫長袍的國王正對前方端坐，眼神冷靜銳利，身後高聳石椅刻有蛻變蝴蝶與新月紋飾'
  },

  // 錢幣牌組 (Pentacles)
  'Ace of Pentacles': {
    element: '雲端捧出的金幣與通往遠山的拱門花園',
    scene: '一隻手自雲中托出閃耀五芒星的大金幣，下方是開滿白百合的翠綠花園與一道通往遠方山脈的綠意拱門'
  },
  'Two of Pentacles': {
    element: '無限符號緞帶間上下拋接的兩枚金幣',
    scene: '青年在起伏波浪與船隻背景前輕巧踏步，雙手間兩枚金幣被無限符號形狀的紅絲帶串聯流轉'
  },
  'Three of Pentacles': {
    element: '石拱廊下抬頭討論藍圖的工匠與修道人',
    scene: '年輕石匠站在長凳上專注雕琢教堂拱門，兩位手捧建築圖紙的人正站在下方認真與他核對細節'
  },
  'Four of Pentacles': {
    element: '城鎮外緊抱胸前金幣並踩住腳下金幣的身影',
    scene: '頭頂一枚金幣的男子坐在石墩上，雙臂緊緊環抱胸前金幣，連兩隻腳也牢牢踩住地上的另外兩枚金幣'
  },
  'Five of Pentacles': {
    element: '風雪街頭走過明亮彩繪玻璃窗的兩人',
    scene: '大雪紛飛的夜裡兩個衣衫單薄的人艱難前行，他們身旁牆上明明亮著五枚金幣圖樣的溫暖彩窗，兩人卻低著頭沒抬眼看'
  },
  'Six of Pentacles': {
    element: '一手持天秤、一手分享金幣的商人',
    scene: '衣著寬裕的商人左手提著公正天秤衡量輕重，右手將金幣分給跪在面前的求助者'
  },
  'Seven of Pentacles': {
    element: '下巴輕靠鋤頭凝視藤蔓上七枚金幣的農人',
    scene: '農夫停下耕作把雙手疊在長鋤柄上，低頭靜靜打量面前茂密藤葉間已經結出的金幣果實'
  },
  'Eight of Pentacles': {
    element: '木工桌前埋頭細細敲刻金幣的工匠',
    scene: '遠離後方城鎮喧囂的工作台前，年輕匠人手握槌鑿專注雕刻手中的金幣，一旁木柱已整齊掛滿成品'
  },
  'Nine of Pentacles': {
    element: '豐盛葡萄莊園中手停獵鷹的優雅女子',
    scene: '身穿金黃錦袍的女子悠然漫步在結滿葡萄與金幣的私人花園裡，戴著手套的左手輕巧停著一隻溫馴獵鷹'
  },
  'Ten of Pentacles': {
    element: '家族拱門下白髮長者、伴侶孩童與雙犬',
    scene: '十枚金幣如生命之樹般點綴畫面，拱門旁白髮長者慈祥坐看年輕伴侶交談，孩童正伸手輕撫獵犬'
  },
  'Page of Pentacles': {
    element: '綠茵田野上雙手輕托金幣專注端詳的少年',
    scene: '年輕侍者站在開闊草地與耕田前，雙手只輕輕托著金幣底部，目光像捧著珍貴種子般全神貫注'
  },
  'Knight of Pentacles': {
    element: '耕地高處靜立不動的黑馬與手捧金幣的騎士',
    scene: '她是四位騎士中唯一沒有讓馬奔跑的一位——健壯黑馬四蹄穩穩站定在犁好的田地旁，騎士正冷靜審視遠方道路'
  },
  'Queen of Pentacles': {
    element: '玫瑰花拱下雙手懷抱金幣與草叢間的野兔',
    scene: '皇后坐在盛開紅玫瑰與果實雕刻的石座上溫柔低頭捧著金幣，右下角草叢裡還蹦出一隻充滿生機的棕色小兔'
  },
  'King of Pentacles': {
    element: '爬滿葡萄藤與公牛雕飾的富饒寶座',
    scene: '國王身披繡滿葡萄果串的華服安坐於公牛石座，一手握權杖、一手輕鬆扶著腿上的金幣，神態篤定踏實'
  }
};

/**
 * 取得單張卡牌的正逆位繁中一句話短牌義（用於翻牌拿近眼前時即時顯示）
 */
export function getCardShortMeaningZh(enName, isReversed) {
  const entry = cardMeaningsZh[enName];
  if (!entry) return '';
  return isReversed ? entry.reversed : entry.upright;
}

function findSpreadById(id) {
  return TAROT_SPREADS.find((s) => s.id === id) || TAROT_SPREADS[0];
}

/**
 * 偵測使用者是否主動點名特定牌陣
 */
function detectExplicitSpreadId(text) {
  if (/(塞爾特|凱爾特|十字牌陣|十張)/.test(text)) return 'celtic_cross_10';
  if (/(維納斯|八張)/.test(text)) return 'venus_love_8';
  if (/(馬蹄鐵|七張)/.test(text)) return 'horseshoe_7';
  if (/(陰影|五芒星|面具)/.test(text) && /(牌陣|探索)/.test(text)) return 'shadow_work_5';
  if (/(二擇一|二選一|抉擇牌陣)/.test(text)) return 'two_paths_5';
  if (/(關係對鏡|對鏡牌陣)/.test(text)) return 'relationship_mirror_4';
  if (/(四元素)/.test(text)) return 'four_elements_4';
  if (/(身心靈|三角牌陣)/.test(text)) return 'mind_body_spirit_3';
  if (/(時間之流|聖三角|過去現在未來)/.test(text)) return 'time_flow_3';
  if (/(單張|一張牌|每日一抽|今日指引)/.test(text)) return 'single_guidance_1';
  return null;
}

/**
 * 偵測對話內容所屬主題、深度層級與明確度（依據 tarot-divination Skill 三要素判準與 10 大牌陣選配矩陣）
 */
function analyzeDialogueContext(userTexts) {
  const joined = userTexts.join(' ').trim();
  const latest = (userTexts[userTexts.length - 1] || '').trim();
  const explicitSpreadId = detectExplicitSpreadId(joined);

  const hasChoice =
    /(還是|或者|或是|猶豫|二選一|二擇一|兩難|選哪|哪一個|該不該|要不要|去留|離職|跳槽|轉職|換工作|留任|告白|搬家|兩條路|兩個選擇|offer)/i.test(
      joined
    );
  const hasLove =
    /(感情|愛情|戀愛|曖昧|喜歡|暗戀|前任|前男友|前女友|複合|復合|分手|斷聯|冷戰|男友|女友|另一半|伴侶|老公|老婆|婚姻|結婚|桃花|單身|脫單|暈船|冷淡|已讀|對象|交往|約會)/.test(
      joined
    );
  const hasInterpersonal =
    /(合夥|同事|主管|老闆|朋友|家人|父母|客戶|關係|相處|對方|他|她)/.test(joined);
  const hasCareer =
    /(工作|職場|事業|升遷|面試|求職|找工作|創業|開店|專案|業績|公司|上班|薪水|副業)/.test(
      joined
    );
  const hasInner =
    /(迷茫|迷惘|焦慮|壓力|心情|內耗|低潮|方向|不知道自己|很累|疲憊|卡住|身心|意義|沒動力|不安)/.test(
      joined
    );
  const hasHolistic =
    /(整體|全面|全方位|財務|金錢|財運|資源|規劃|計畫|平衡|檢視|盤點)/.test(joined);

  // 1) 單張指引：今日／當下輕量單點態度提醒（非複雜雙人或重大長篇困局）
  const isQuickSingleGuidance =
    !hasChoice &&
    (/(今日|今天|當下|此刻|明天|等一下|待會).*(指引|提醒|注意什麼|心態|態度|能量|建議)/.test(
      joined
    ) ||
      /(抽一張|單張|一句提醒|一個提醒|快速指引)/.test(joined));

  // 2) 深層愛情糾葛（維納斯之愛 8 張 vs 一般雙人對鏡 4 張）
  const isDeepRomance =
    hasLove &&
    !/(單身|脫單|新對象|新桃花)/.test(joined) &&
    (/(復合|複合|分手|斷聯|冷戰|僵局|忽冷忽熱|反覆|拉扯|口是心非|真心|潛意識|婚姻危機|第三者|放不下|糾纏|深層|徹底)/.test(
      joined
    ) ||
      (joined.length >= 36 && /(曖昧|前任|伴侶|男友|女友|老公|老婆)/.test(joined)));

  // 3) 一般雙人互動（職場上下屬、合夥、朋友家人、初期曖昧或日常交往溝通）
  const isTwoPersonInteraction =
    (hasLove && !/(單身|脫單|新對象|新桃花)/.test(joined)) ||
    (hasInterpersonal && /(對方|他|她|合夥|主管|老闆|同事|朋友|家人|伴侶)/.test(joined));

  // 4) 陰影探索與重複人生／關係迴圈（5 張陰影五芒星 vs 3 張當下身心靈）
  const isShadowLoop =
    /(重複|總是|每次都|一樣的模式|迴圈|輪迴|陰影|面具|討好|逞強|自我懷疑|自我價值|原生家庭|恐懼|逃避|不敢面對|內在小孩|突破自我)/.test(
      joined
    );

  // 5) 卡關許久的複雜難題／過渡期破局（7 張馬蹄鐵 vs 3 張時間之流）
  const isStuckComplexProblem =
    /(卡關|卡住很久|停滯|僵局|瓶頸|過渡期|一直沒進展|找不到原因|不知道問題出在哪|怎麼突破|破局|轉機|隱藏|外在環境|阻礙)/.test(
      joined
    );

  // 6) 重大人生轉折／多方交織困局／長遠全局深度剖析（10 張塞爾特十字）
  const isMajorCrossroads =
    /(人生轉折|重大決定|重大轉折|跨領域|人生方向|長遠規劃|年度規劃|整年|全方位深度|家庭與事業|多方壓力|徹底剖析|全局|連環|何去何從)/.test(
      joined
    ) ||
    (joined.length >= 52 && hasCareer && hasInner && hasHolistic);

  const hasVagueFortune =
    /^(我想問|想問|問|算|看)?(最近|今年|本月|下個月|近期)?(的)?(整體)?(運勢|感情|愛情|工作|事業|財運|學業|人際|桃花)(好不好|如何|怎樣|怎麼樣)?[？?！!。～~]*$/.test(
      joined
    );

  // 具體情境訊號：提及特定角色／時間背景／事件狀態
  const hasSpecificContext =
    isQuickSingleGuidance ||
    /(曖昧|前任|前男|前女|男友|女友|伴侶|老公|老婆|單身|同事|主管|合夥|面試|開會|提案|考試|專案|創業|離職|轉職|跳槽|搬家|新公司|現職|兩個月|三個月|半年|最近變|突然|一直|目前在|考慮|拿到|總是)/.test(
      joined
    ) ||
    joined.length >= 22;

  // 核心探索焦點訊號：想了解什麼面向
  const hasFocusAngle =
    isQuickSingleGuidance ||
    Boolean(explicitSpreadId) ||
    /(想法|心態|怎麼想|走向|發展|結果|未來|建議|怎麼做|該怎麼|注意什麼|態度|好不好|適不適合|機會|可能|原因|盲點|阻礙|課題|選哪|比較|突破|破局|行動|方案|因素|知道|指引|盤點|檢視|評估|全貌|剖析|探索|看清|了解|方向|狀態)/.test(
      joined
    ) ||
    hasChoice;

  // 宿命／極短是非題偵測
  const isPureYesNoShort =
    joined.length <= 12 && /(會不會|是不是|能不能|有沒有|嗎|呢)[？?]*$/.test(latest);

  return {
    joined,
    latest,
    totalLen: joined.length,
    turnCount: userTexts.length,
    explicitSpreadId,
    hasChoice,
    hasLove,
    hasInterpersonal,
    hasCareer,
    hasInner,
    hasHolistic,
    isQuickSingleGuidance,
    isDeepRomance,
    isTwoPersonInteraction,
    isShadowLoop,
    isStuckComplexProblem,
    isMajorCrossroads,
    hasVagueFortune,
    hasSpecificContext,
    hasFocusAngle,
    isPureYesNoShort
  };
}

/**
 * 依據問題結構、主題與複雜度挑選最契合的 3D 牌陣（涵蓋全部 10 大牌陣用途決策樹）
 */
function selectBestSpread(ctx) {
  const SPREAD_REASONS = {
    single_guidance_1:
      '這個問題很聚焦在當下的心態提醒，我們用「單張指引牌陣」，抽出最純粹關鍵的一張牌為你定錨。',
    time_flow_3:
      '我們用經典的「時間之流三牌陣」，順著過去的脈絡與當下的處境，看看接下來自然延伸的方向。',
    mind_body_spirit_3:
      '想先陪你理清內心的聲音，我們用「身心靈三角牌陣」，看看你現在的思緒、心底真實的感受，以及高維度的指引。',
    four_elements_4:
      '這件事適合從行動、人際感受、思考策略與現實資源四個面向一起盤點，用「四元素平衡牌陣」最能幫你看清全貌。',
    relationship_mirror_4:
      '這件事牽動著兩個人的互動，我們用「關係對鏡四牌陣」，映照你與對方的真實狀態、中間的課題，以及接下來的走向。',
    two_paths_5:
      '你正站在兩難的路口，我們用「二擇一抉擇牌陣」，同時攤開兩條路各自的過程與結果，陪你安心做決定。',
    shadow_work_5:
      '這份困惑觸及了內在深處的慣性與自我課題，我們用「陰影探索五牌陣」，溫柔照見外在面具與內心恐懼，陪你找到突破迴圈的成長路徑。',
    horseshoe_7:
      '這件事已經卡關了一陣子，牽涉潛在變數與外在局勢，我們用「馬蹄鐵七牌陣」，深入找出隱藏因素、核心阻礙與最關鍵的破局行動。',
    venus_love_8:
      '這段感情裡藏著比較深的情緒拉扯與未說出口的心事，我們用「維納斯之愛牌陣」，細膩對照雙方的真心、互動影響、潛意識課題與感情指引。',
    celtic_cross_10:
      '這是一道牽動長遠方向的重要課題，我們用最完整的「塞爾特十字牌陣」，從眼前的交錯挑戰、潛意識根源到外在環境與最終結果，為你做一次透徹的全景剖析。'
  };

  if (ctx.explicitSpreadId && SPREAD_REASONS[ctx.explicitSpreadId]) {
    return {
      spreadId: ctx.explicitSpreadId,
      reason: SPREAD_REASONS[ctx.explicitSpreadId]
    };
  }

  // 1. 明確二選一比較 ➔ 二擇一抉擇牌陣 (5 張)
  if (ctx.hasChoice) {
    return { spreadId: 'two_paths_5', reason: SPREAD_REASONS.two_paths_5 };
  }

  // 2. 當下單一事件態度／今日快速指引 ➔ 單張指引牌陣 (1 張)
  if (ctx.isQuickSingleGuidance) {
    return { spreadId: 'single_guidance_1', reason: SPREAD_REASONS.single_guidance_1 };
  }

  // 3. 重大人生轉折／多方交織長遠大局 ➔ 塞爾特十字牌陣 (10 張)
  if (ctx.isMajorCrossroads) {
    return { spreadId: 'celtic_cross_10', reason: SPREAD_REASONS.celtic_cross_10 };
  }

  // 4. 深層感情糾葛（復合、冷戰、反覆曖昧拉扯、深層依附）➔ 維納斯之愛牌陣 (8 張)
  if (ctx.isDeepRomance) {
    return { spreadId: 'venus_love_8', reason: SPREAD_REASONS.venus_love_8 };
  }

  // 5. 一般雙人互動（日常感情溝通、初期曖昧、合夥、職場人際）➔ 關係對鏡四牌陣 (4 張)
  if (ctx.isTwoPersonInteraction) {
    return { spreadId: 'relationship_mirror_4', reason: SPREAD_REASONS.relationship_mirror_4 };
  }

  // 6. 重複生命迴圈／外在面具與內在陰影恐懼 ➔ 陰影探索五牌陣 (5 張)
  if (ctx.isShadowLoop) {
    return { spreadId: 'shadow_work_5', reason: SPREAD_REASONS.shadow_work_5 };
  }

  // 7. 卡關一段時間的複雜瓶頸／過渡期尋求具體破局行動 ➔ 馬蹄鐵七牌陣 (7 張)
  if (ctx.isStuckComplexProblem) {
    return { spreadId: 'horseshoe_7', reason: SPREAD_REASONS.horseshoe_7 };
  }

  // 8. 當下情緒內耗、理智與情感拉扯 ➔ 身心靈三角牌陣 (3 張)
  if (ctx.hasInner && !ctx.hasCareer && !ctx.hasHolistic) {
    return { spreadId: 'mind_body_spirit_3', reason: SPREAD_REASONS.mind_body_spirit_3 };
  }

  // 9. 新計畫／創業／職涯資源四面向全面盤點 ➔ 四元素平衡牌陣 (4 張)
  if (ctx.hasHolistic || (ctx.hasCareer && /(創業|開店|專案|規劃|資源|全面|財務)/.test(ctx.joined))) {
    return { spreadId: 'four_elements_4', reason: SPREAD_REASONS.four_elements_4 };
  }

  // 10. 單一事件過去現在未來的因果推演 ➔ 時間之流三牌陣 (3 張)
  return { spreadId: 'time_flow_3', reason: SPREAD_REASONS.time_flow_3 };
}

/**
 * 將多輪對話自然收斂成一句清晰完整的繁體中文占卜問題（對應 10 大牌陣焦點）
 */
function buildCrystallizedQuestion(userTexts, ctx, spreadId) {
  const cleanParts = userTexts
    .map((t) => t.replace(/[？?！!。]+$/g, '').trim())
    .filter(Boolean);

  if (cleanParts.length === 1 && cleanParts[0].length >= 16) {
    return `${cleanParts[0]}？`;
  }

  const combinedSummary = cleanParts.join('，');
  switch (spreadId) {
    case 'single_guidance_1':
      return `面對「${combinedSummary}」，當下最核心的心態提醒與行動指引為何？`;
    case 'two_paths_5':
      return `面對「${combinedSummary}」，兩個選擇各自會經歷什麼樣的過程與結果？`;
    case 'venus_love_8':
      return `關於「${combinedSummary}」，雙方內心真實心意、互動影響、潛意識課題與接下來的感情指引為何？`;
    case 'relationship_mirror_4':
      return `關於「${combinedSummary}」，雙方目前的真實狀態、彼此之間的課題與未來走向為何？`;
    case 'shadow_work_5':
      return `面對「${combinedSummary}」，外在面具與內在陰影如何影響當下的我，又該如何走向自我整合與突破？`;
    case 'horseshoe_7':
      return `針對「${combinedSummary}」，背後的隱藏因素、核心阻礙、外在環境影響與突破僵局的具體行動為何？`;
    case 'celtic_cross_10':
      return `面對「${combinedSummary}」，從當下交錯挑戰、潛意識根源到外在環境與長遠最終結果的完整脈絡為何？`;
    case 'mind_body_spirit_3':
      return `面對「${combinedSummary}」，目前的思緒盲點、內心真實渴望與接下來的調適方向為何？`;
    case 'four_elements_4':
      return `關於「${combinedSummary}」，在行動、人際情感、思考策略與現實條件上的指引為何？`;
    default:
      return `關於「${combinedSummary}」，過去的脈絡、當下的處境與接下來的發展方向為何？`;
  }
}

/**
 * 依據對話脈絡與選定牌陣推導「問題分類」、「使用者潛在疑慮清單」與「當下情緒基調」
 */
function inferQuestionMetaAndConcerns(ctx, spreadId) {
  const CATEGORY_BY_SPREAD = {
    single_guidance_1: 'daily',
    time_flow_3: 'timeline',
    mind_body_spirit_3: 'inner',
    four_elements_4: 'holistic',
    relationship_mirror_4: 'relationship',
    two_paths_5: 'choice',
    shadow_work_5: 'shadow',
    horseshoe_7: 'breakthrough',
    venus_love_8: 'deep_love',
    celtic_cross_10: 'life_crossroads'
  };

  const questionCategory = CATEGORY_BY_SPREAD[spreadId] || 'timeline';
  const concerns = [];
  let emotionalTone = '帶著期待與謹慎，希望透過牌面釐清方向';

  if (spreadId === 'two_paths_5' || ctx.hasChoice) {
    concerns.push('擔心選錯方向會帶來後悔或承擔預期外的代價');
    concerns.push('不清楚兩條路在實際執行過程中的真實阻力與長遠收穫');
    emotionalTone = '站在兩難路口反覆權衡，渴望看清利弊後安心下決定';
  } else if (spreadId === 'venus_love_8' || ctx.isDeepRomance) {
    concerns.push('不確定對方表面態度背後真正的想法與在乎程度');
    concerns.push('害怕繼續投入會再次受傷，卻又放不下彼此之間的羈絆');
    emotionalTone = '情感牽掛深切，在期待靠近與自我保護之間拉扯';
  } else if (spreadId === 'relationship_mirror_4' || ctx.isTwoPersonInteraction) {
    concerns.push('不確定雙方認知與期待是否對等，擔心溝通產生誤解');
    concerns.push('想找出橫在兩人之間的關鍵卡點與合適的互動距離');
    emotionalTone = '在意彼此關係動態，希望能找到舒服對頻的相處方式';
  } else if (spreadId === 'shadow_work_5' || ctx.isShadowLoop) {
    concerns.push('困擾於自己為何總在相似的情境或關係模式裡重複打轉');
    concerns.push('習慣以堅強或討好的外在面具應對，卻忽略了心底真實的不安');
    emotionalTone = '渴望誠實面對內在脆弱，尋求深層療癒與自我突破';
  } else if (spreadId === 'horseshoe_7' || ctx.isStuckComplexProblem) {
    concerns.push('事情停滯卡關已久，擔心背後有自己沒察覺的盲點或外在變數');
    concerns.push('迫切需要具體可執行的突破行動，而非空泛的安慰');
    emotionalTone = '面對長期瓶頸感到焦灼悶滯，期盼找到破局轉機';
  } else if (spreadId === 'celtic_cross_10' || ctx.isMajorCrossroads) {
    concerns.push('外在環境壓力與內心長遠理想交織，不確定全局最終會走向何處');
    concerns.push('希望同時看清潛意識深層顧慮與眼前最關鍵的交錯挑戰');
    emotionalTone = '身處重要人生轉折點，慎重尋求全方位的深度指引';
  } else if (spreadId === 'mind_body_spirit_3' || ctx.hasInner) {
    concerns.push('頭腦的理性判斷與內心真實情緒互相拉扯，造成持續內耗');
    concerns.push('一時找不到讓自己重新安定下來、恢復動力的重心');
    emotionalTone = '略帶疲憊與迷惘，需要溫柔梳理內在思緒與感受';
  } else if (spreadId === 'four_elements_4' || ctx.hasHolistic) {
    concerns.push('擔心計畫或現況在行動力、人際、策略或現實資源上有顧此失彼的短板');
    concerns.push('希望確認落地執行時最需要補強的環節');
    emotionalTone = '務實審慎，希望能全面盤點各維度條件並穩健推進';
  } else if (spreadId === 'single_guidance_1') {
    concerns.push('想把握當下最順流的心態與行動節奏');
    concerns.push('留意眼前容易忽略的細節或需要避開的盲點');
    emotionalTone = '平靜專注，尋求當下最精準的一句核心提醒';
  } else {
    concerns.push('不確定目前的局勢接下來會如何自然演變');
    concerns.push('想釐清過去累積的成因如何影響當下，以便提前做好準備');
    emotionalTone = '希望順著時間脈絡看清事情全貌，踏實掌握下一步';
  }

  return { questionCategory, userConcerns: concerns, emotionalTone };
}

/**
 * 建立標準「AI 問診 ➔ 抽牌與解牌階段」交接資料契約 (DrawSessionBrief)
 */
export function buildDrawSessionBrief({
  coreQuestion,
  questionCategory = 'timeline',
  userConcerns = [],
  emotionalTone = '',
  spreadId,
  spreadReason = ''
}) {
  const spread = findSpreadById(spreadId);
  const cleanCore = (coreQuestion || '').trim() || `關於「${spread.name}」的核心指引為何？`;
  const normalizedConcerns =
    Array.isArray(userConcerns) && userConcerns.length > 0
      ? userConcerns
      : ['釐清目前處境的核心盲點', '確認接下來最合適的心態與行動方向'];

  return {
    coreQuestion: cleanCore,
    questionCategory,
    userConcerns: normalizedConcerns,
    emotionalTone: emotionalTone || '靜心專注，期待透過牌面獲得清晰方向',
    spreadId: spread.id,
    spreadName: spread.name,
    spreadReason: spreadReason || spread.desc,
    slotFocusMap: spread.slots.map((slot, idx) => ({
      slotIndex: idx,
      slotLabel: slot.label,
      readingFocus: `${slot.hint}（回應核心提問：${cleanCore.replace(/[？?]+$/, '')}）`
    }))
  };
}

/**
 * 「直接抽牌」專用交接資料：固定採用「單張指引牌陣 (single_guidance_1)」抽取今日運勢與最需要注意的事
 */
export function buildDailyGuidanceDrawBrief() {
  return buildDrawSessionBrief({
    coreQuestion: '今日整體運勢與當下最需要注意的事為何？',
    questionCategory: 'daily',
    userConcerns: [
      '今日整體能量走向與適合把握的順流機會',
      '今天在人際、工作或情緒上最需要留意的細節與提醒'
    ],
    emotionalTone: '平靜開放，準備迎接今日的運勢提醒與心態定錨',
    spreadId: 'single_guidance_1',
    spreadReason: '以單張指引聚焦今日整體能量流動，點出今天最值得留意的關鍵提醒。'
  });
}

/**
 * 測試版快速選取任意牌陣時的交接資料產生器（若使用者已輸入問題則保留問題，否則自動帶入對應主題提問）
 */
export function buildQuickSpreadDrawBrief(spreadId, rawUserText = '') {
  const trimmed = (rawUserText || '').trim();
  if (!trimmed && spreadId === 'single_guidance_1') {
    return buildDailyGuidanceDrawBrief();
  }

  const spread = findSpreadById(spreadId);
  const DEFAULT_QUESTIONS_BY_SPREAD = {
    single_guidance_1: '今日整體運勢與當下最需要注意的事為何？',
    time_flow_3: '目前心中掛念的這件事，過去成因、當下處境與接下來發展走向為何？',
    mind_body_spirit_3: '面對近期的狀態，我目前的理性盲點、內心真實感受與靈性調適指引為何？',
    four_elements_4: '針對近期關注的計畫與生活，在行動、情感、思維與現實四個面向的平衡指引為何？',
    relationship_mirror_4: '在這段關係與互動中，我與對方目前的狀態、彼此課題與未來走向為何？',
    two_paths_5: '面對眼前的選項 A 與選項 B，兩條路各自會經歷什麼樣的過程與結果？',
    shadow_work_5: '面對反覆出現的內在卡點，我的外在面具、內在陰影、核心課題與成長路徑為何？',
    horseshoe_7: '針對目前卡關的處境，背後的隱藏因素、主要阻礙、外在環境與具體破局行動為何？',
    venus_love_8: '在這段深層感情裡，雙方的真心、互動影響、潛意識課題與接下來的感情指引為何？',
    celtic_cross_10: '面對現階段的重要人生課題，從當下交錯挑戰、潛意識根源到外在環境與最終結果的全局脈絡為何？'
  };

  const ctx = analyzeDialogueContext(trimmed ? [trimmed] : []);
  const coreQuestion = trimmed
    ? buildCrystallizedQuestion([trimmed], ctx, spread.id)
    : DEFAULT_QUESTIONS_BY_SPREAD[spread.id] || `透過「${spread.name}」探索當下的核心指引為何？`;
  const { questionCategory, userConcerns, emotionalTone } = inferQuestionMetaAndConcerns(
    ctx,
    spread.id
  );
  const { reason } = selectBestSpread({ ...ctx, explicitSpreadId: spread.id });

  return buildDrawSessionBrief({
    coreQuestion,
    questionCategory,
    userConcerns,
    emotionalTone,
    spreadId: spread.id,
    spreadReason: reason
  });
}

/**
 * 建立「抽牌翻牌完成 ➔ 送交 AI 深度解牌」的標準請求結構 (ReadingRequestPayload)
 */
export function buildReadingRequestPayload({ drawBrief, spread, drawnItems }) {
  const activeSpread = spread || findSpreadById(drawBrief?.spreadId);
  const effectiveBrief =
    drawBrief ||
    buildQuickSpreadDrawBrief(activeSpread.id, '');

  return {
    drawBrief: effectiveBrief,
    drawnCards: drawnItems.map((item, idx) => ({
      slotIndex: idx,
      slotLabel: item.slot.label,
      slotHint: item.slot.hint,
      readingFocus:
        effectiveBrief.slotFocusMap?.[idx]?.readingFocus || item.slot.hint,
      cardId: item.deckCard.id,
      cardEnName: item.deckCard.enName,
      cardZhName: item.deckCard.zhName,
      orientation: item.isCrossed
        ? 'crossed'
        : item.isReversed
          ? 'reversed'
          : 'upright'
    }))
  };
}

/**
 * 回傳單張抽中卡牌於當前牌陣指定位置中的完整意義說明
 */
export function getCardInSpreadMeaningZh(item, slotIdx) {
  const enName = item.deckCard.enName;
  const zhName = item.deckCard.zhName;
  const orientZh = item.isCrossed ? '橫置交錯' : item.isReversed ? '逆位' : '正位';
  const shortMeaning = getCardShortMeaningZh(enName, item.isReversed);
  const visual = RWS_VISUAL_DETAILS_ZH[enName] || {
    element: `${zhName}的核心構圖`,
    scene: `牌面中呈現出《${zhName}》鮮明的象徵姿態`
  };

  const orientTone = item.isCrossed
    ? '以橫置交錯落在核心牌之上，代表這股能量正是你眼前正面交鋒的張力與關鍵課題。'
    : item.isReversed
      ? '因為是逆位，代表這份能量目前還在心裡拉扯或尚未完全舒展開來，也提醒你留意是否哪裡用力過頭了。'
      : '以正位落在這裡，代表這股力量正直接而清楚地影響著這個環節。';

  return {
    slotBadge: `第 ${slotIdx + 1} 張 · ${item.slot.label}`,
    cardTitle: `${zhName}（${orientZh}）`,
    slotRole: item.slot.hint,
    meaningText: `落在代表「${item.slot.label}」的位置，核心牌義是：${shortMeaning}${orientTone}牌面裡的「${visual.element}」也正好映照出你此刻的狀態。`
  };
}

const DEFAULT_CLOUD_WORKER_BASE = 'https://tarot-soraya-api.sengallery.workers.dev';

/**
 * 判斷目前是否為純離線流程測試模式（網址含 ?debug=1、?debug=true、?debug 或 ?mode=debug）
 * 啟用時完全不呼叫任何真實 Gemini API，零 Token 消耗，專供測試完整互動與動畫流程。
 */
export function isTarotDebugMode() {
  if (typeof window === 'undefined') return false;
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.has('debug')) {
      const val = (params.get('debug') || '').trim().toLowerCase();
      if (val !== '0' && val !== 'false') return true;
    }
    const mode = (params.get('mode') || '').trim().toLowerCase();
    return mode === 'debug' || mode === 'offline';
  } catch {
    return false;
  }
}

/**
 * 解析後端 Gemini API 端點網址：
 * 0. 若處於 Debug 模式 (`?debug=1`)，直接回傳 `null` 強制走純離線引擎、絕不呼叫真 API
 * 1. 支援網址參數 `?api=https://xxx.workers.dev` 臨時指定並寫入 sessionStorage
 * 2. 支援環境變數 `VITE_TAROT_API_BASE` 覆寫
 * 3. 本機開發 / 區網手機預覽（localhost / 127.0.0.1 / 192.168.x.x 等）自動走本機 `/api/...`
 * 4. 線上正式版（如 GitHub Pages）預設自動連線至已部署的 Cloudflare Worker (`DEFAULT_CLOUD_WORKER_BASE`)
 */
function resolveTarotApiEndpoint(endpointPath) {
  if (isTarotDebugMode()) {
    return null;
  }

  let configuredBase = '';

  if (typeof window !== 'undefined') {
    try {
      const params = new URLSearchParams(window.location.search);
      const apiParam = params.get('api');
      if (apiParam) {
        configuredBase = apiParam.trim();
        window.sessionStorage?.setItem('TAROT_API_BASE', configuredBase);
      } else {
        configuredBase = (window.sessionStorage?.getItem('TAROT_API_BASE') || '').trim();
      }
    } catch {
      // ignore storage errors
    }
  }

  if (!configuredBase && typeof import.meta !== 'undefined' && import.meta.env?.VITE_TAROT_API_BASE) {
    configuredBase = String(import.meta.env.VITE_TAROT_API_BASE).trim();
  }

  if (configuredBase) {
    return `${configuredBase.replace(/\/+$/, '')}${endpointPath}`;
  }

  const isViteDev = typeof import.meta !== 'undefined' && Boolean(import.meta.env?.DEV);
  if (isViteDev) {
    return endpointPath;
  }

  if (typeof window !== 'undefined' && window.location?.hostname) {
    const host = window.location.hostname;
    const isLocalOrLan =
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '0.0.0.0' ||
      /^192\.168\.\d+\.\d+$/.test(host) ||
      /^10\.\d+\.\d+\.\d+$/.test(host) ||
      /^172\.(1[6-9]|2\d|3[0-1])\.\d+\.\d+$/.test(host);
    if (isLocalOrLan) {
      return endpointPath;
    }
    return `${DEFAULT_CLOUD_WORKER_BASE}${endpointPath}`;
  }

  return null;
}

/**
 * 階段一：索拉雅純文字問診與牌陣推薦
 * 優先呼叫後端 Gemini 4 (`gemini-4-hydrogen`) `/api/consult`；若尚未填入金鑰或網路異常，自動無縫降級至離線智慧引擎。
 * @param {Array<{role: 'assistant'|'user', text: string}>} messages
 */
export async function sorayaConsult(messages) {
  const endpoint = resolveTarotApiEndpoint('/api/consult');
  if (endpoint && typeof fetch === 'function') {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages })
      });
      if (res.ok) {
        const data = await res.json();
        if (data && (data.status === 'clarifying' || data.status === 'ready') && data.reply) {
          return {
            ...data,
            source: 'gemini',
            modelUsed: data.meta?.modelUsed || 'gemini-4-hydrogen'
          };
        }
      } else {
        const errBody = await res.json().catch(() => ({}));
        console.info(
          '[Soraya] /api/consult 未啟用或回傳非 200，自動切換離線問診保底：',
          errBody.error || res.status
        );
      }
    } catch (err) {
      console.info('[Soraya] /api/consult 連線失敗，自動切換離線問診保底：', err?.message || err);
    }
  }

  return sorayaConsultOffline(messages);
}

/**
 * 階段一離線保底問診引擎（遵循 tarot-divination Skill 交接資料契約）
 * @param {Array<{role: 'assistant'|'user', text: string}>} messages
 */
export async function sorayaConsultOffline(messages) {
  // 模擬索拉雅閉眼沉思傾聽的自然停頓 (0.85 秒)
  await delay(850);

  const userTexts = messages.filter((m) => m.role === 'user').map((m) => m.text.trim()).filter(Boolean);
  const ctx = analyzeDialogueContext(userTexts);

  // 判斷是否已足夠明確（同時具備具體情境＋核心焦點，或已追問滿 3 輪觸發保底收斂）
  const isClearEnough =
    ctx.turnCount >= 4 ||
    (!ctx.hasVagueFortune &&
      !ctx.isPureYesNoShort &&
      ctx.hasSpecificContext &&
      ctx.hasFocusAngle &&
      ctx.totalLen >= 15) ||
    (ctx.turnCount >= 2 && ctx.totalLen >= 18 && (ctx.hasSpecificContext || ctx.hasFocusAngle)) ||
    (ctx.turnCount >= 3 && ctx.totalLen >= 10);

  if (!isClearEnough) {
    let reply = '';

    if (ctx.turnCount === 1) {
      if (ctx.hasLove) {
        if (/(前任|曖昧|男友|女友|伴侶|喜歡的人|他|她)/.test(ctx.joined)) {
          reply =
            '聽得出來這個人最近很牽動你的心緒呢。想先聽你多說一點，你們目前大概處在什麼樣的互動狀態？你最想看清他的想法，還是你們接下來的走向？';
        } else {
          reply =
            '好呀，感情的事往往最貼近我們心裡柔軟的地方。你心裡現在有一個特定想問的人嗎？還是想看看接下來遇見新對象的機會呢？';
        }
      } else if (ctx.hasCareer) {
        reply =
          '每天面對工作上的壓力確實很消耗心力。這份困擾主要是因為目前手邊的工作與人際讓你卡住了，還是你心裡其實正在猶豫要不要換個環境呢？';
      } else if (ctx.hasChoice) {
        reply =
          '站在選擇題前面反覆權衡的時候最讓人內耗了。可以跟我說說你目前正在猶豫的是哪兩條路，心裡最放不下的顧慮又是什麼嗎？';
      } else if (ctx.hasVagueFortune || ctx.totalLen <= 8) {
        reply =
          '當然可以，不過如果把問題範圍拉得太廣，牌面給出的指引反而容易失焦。最近在你的生活裡——像是某段關係、工作去留，或心裡某個卡關——哪一件事是你此刻最掛心的呢？';
      } else if (ctx.hasInner) {
        reply =
          '先抱抱這陣子辛苦撐著的你。這份迷惘或疲憊，最近主要是被哪一件具體的事情或哪段關係觸發的呢？';
      } else {
        reply =
          '我在聽呢。為了讓等一下抽出的牌能更準確回應你的處境，可以再多告訴我一點這件事目前的狀況，還有你心裡最想釐清的那個點嗎？';
      }
    } else if (ctx.turnCount === 2) {
      if (ctx.hasLove && !ctx.hasFocusAngle) {
        reply =
          '明白你的處境了，卡在這種不上不下的感覺裡真的很讓人揪心。那這次透過牌，你最想先看清對方的真實心態，還是想知道自己下一步該主動或退後一步呢？';
      } else if (ctx.hasCareer && !ctx.hasChoice) {
        reply =
          '原來背後有這樣的脈絡。那在這件事上，你最希望牌幫你看清接下來的發展趨勢，還是想找出目前可以調整突破的關鍵做法呢？';
      } else {
        reply =
          '謝謝你願意跟我分享這些細節，輪廓已經清楚很多了。最後想確認一下，面對這個狀況，你心裡最希望今天這副牌幫你照亮哪一個問題呢？';
      }
    } else {
      reply =
        '我感受到你心裡那份說不清的糾結了。再跟我說一句就好——如果今天離開這張牌桌前只能帶走一個答案，你最想知道的是什麼？';
    }

    return {
      status: 'clarifying',
      reply,
      missingAspects: ['context_or_focus'],
      drawBrief: null,
      crystallizedQuestion: null,
      recommendedSpreadId: null,
      spreadReason: null
    };
  }

  // 問題已明確（或滿 3 輪由索拉雅溫柔協助收斂定題）：建立標準 DrawSessionBrief 交接物件
  const { spreadId, reason } = selectBestSpread(ctx);
  const spread = findSpreadById(spreadId);
  const crystallizedQuestion = buildCrystallizedQuestion(userTexts, ctx, spreadId);
  const { questionCategory, userConcerns, emotionalTone } = inferQuestionMetaAndConcerns(
    ctx,
    spread.id
  );
  const drawBrief = buildDrawSessionBrief({
    coreQuestion: crystallizedQuestion,
    questionCategory,
    userConcerns,
    emotionalTone,
    spreadId: spread.id,
    spreadReason: reason
  });

  const reply =
    ctx.turnCount === 1
      ? `你的問題很清楚，我已經感受到這件事對你的份量了。${reason}準備好的話，我們就開始洗牌吧。`
      : `謝謝你把心裡的話慢慢說開，現在方向已經很明確了。${reason}接下來就交給你的直覺，我們開始洗牌吧。`;

  return {
    status: 'ready',
    reply,
    missingAspects: [],
    drawBrief,
    crystallizedQuestion: drawBrief.coreQuestion,
    recommendedSpreadId: drawBrief.spreadId,
    spreadName: drawBrief.spreadName,
    spreadReason: drawBrief.spreadReason
  };
}

/**
 * 統計抽中牌陣的大阿爾克那與四花色分布（對應 12 步判讀法第 9 步 compare_cards_within_spread 全局盤點）
 */
function analyzeSpreadSuitAndArcanaOverview(drawnItems, reversedCount) {
  const n = drawnItems.length;
  const suitCounts = { wands: 0, cups: 0, swords: 0, pentacles: 0 };
  let majorCount = 0;

  for (const it of drawnItems) {
    const id = it.deckCard.id;
    if (id.startsWith('major_')) majorCount++;
    else if (id.startsWith('wands_')) suitCounts.wands++;
    else if (id.startsWith('cups_')) suitCounts.cups++;
    else if (id.startsWith('swords_')) suitCounts.swords++;
    else if (id.startsWith('pentacles_')) suitCounts.pentacles++;
  }

  const SUIT_META = {
    wands: { name: '權杖（火・行動與熱情）', missingHint: '外在行動推進與主動出擊的火苗' },
    cups: { name: '聖杯（水・情感與直覺連結）', missingHint: '柔軟的情感交流與自我接納' },
    swords: { name: '寶劍（風・理性邏輯與界線）', missingHint: '抽離情緒後的客觀釐清與溝通界線' },
    pentacles: { name: '錢幣（土・現實資源與穩定落地）', missingHint: '具體可執行的現實步驟與資源配置' }
  };

  let arcanaAndSuitPattern = '';
  if (n === 1) {
    const only = drawnItems[0];
    if (only.deckCard.id.startsWith('major_')) {
      arcanaAndSuitPattern = `單張抽出大阿爾克那《${only.deckCard.zhName}》，顯示當下提醒觸及較深層的心態校準與生命課題。`;
    } else {
      const suitKey = Object.keys(suitCounts).find((k) => suitCounts[k] > 0) || 'pentacles';
      arcanaAndSuitPattern = `單張落在${SUIT_META[suitKey].name}牌組，聚焦於日常具體可感的能量流動。`;
    }
  } else {
    const parts = [];
    if (majorCount >= Math.max(2, Math.ceil(n * 0.35))) {
      parts.push(`牌陣中有 ${majorCount} 張大阿爾克那，代表此事正牽動重要的生命轉折與深層心理功課`);
    } else if (majorCount === 0) {
      parts.push('全數為小阿爾克那日常牌組，代表事情的主導權高度握在你日常的互動與選擇中');
    } else {
      parts.push(`包含 ${majorCount} 張大阿爾克那作為核心轉折錨點，搭配小阿爾克那呈現日常細節`);
    }

    const sortedSuits = Object.entries(suitCounts).sort((a, b) => b[1] - a[1]);
    const [topSuit, topCnt] = sortedSuits[0];
    if (topCnt >= 2) {
      parts.push(`花色上以${SUIT_META[topSuit].name}最為明顯（${topCnt} 張）`);
    }
    if (n >= 4) {
      const missing = Object.entries(suitCounts)
        .filter(([, cnt]) => cnt === 0)
        .map(([k]) => SUIT_META[k].missingHint);
      if (missing.length === 1) {
        parts.push(`而牌面未出現對應花色的「${missing[0]}」，正好提醒你別忽略了這個維度`);
      }
    }
    arcanaAndSuitPattern = `${parts.join('；')}。`;
  }

  let energyDynamics = '';
  if (n === 1) {
    energyDynamics = drawnItems[0].isReversed
      ? '牌面以逆位呈現，代表能量偏向內在沉澱或微調步調，宜放慢呼吸避免急躁用力。'
      : '牌面以正位呈現，能量流動順暢直接，適合順勢穩定推進。';
  } else if (reversedCount === 0) {
    energyDynamics = '全陣皆為正位能量，整體脈絡外顯而明朗，局勢推進幾乎沒有隱晦迂迴的阻滯。';
  } else if (reversedCount > n / 2) {
    energyDynamics = `共有 ${reversedCount} 張逆位牌，顯示多數想法與情緒仍在內心醞釀調適，屬於「先安頓內在、再向外推進」的節奏。`;
  } else {
    energyDynamics = `正逆位交錯平衡（逆位 ${reversedCount} 張），顯示外在推進中夾雜著幾處需要細心轉化與放慢調整的環節。`;
  }

  return { arcanaAndSuitPattern, energyDynamics, majorCount };
}

/**
 * 嚴格依循 tarot_reading_method.json 12 步判讀法與 visual_attention_rules.json，
 * 產生標準 AI 詳細解牌回覆物件 `ReadingResponsePayload`（目前為本地擬真生成，接上 LLM API 後直接回傳同結構 JSON）
 */
export function buildReadingResponsePayload({
  drawBrief,
  crystallizedQuestion,
  spread,
  drawnItems
}) {
  const effectiveBrief =
    drawBrief ||
    buildQuickSpreadDrawBrief(spread.id, crystallizedQuestion || '');
  const coreQ = effectiveBrief.coreQuestion || crystallizedQuestion || '';
  const cleanQ = coreQ.replace(/[？?]+$/g, '').trim();
  const concerns = effectiveBrief.userConcerns || [];
  const reversedCount = drawnItems.filter((it) => it.isReversed).length;

  const firstItem = drawnItems[0];
  const lastItem = drawnItems[drawnItems.length - 1];
  const lastMeaning = getCardShortMeaningZh(lastItem.deckCard.enName, lastItem.isReversed);
  const meaningOf = (it) => getCardShortMeaningZh(it.deckCard.enName, it.isReversed);
  const orientCodeOf = (it) =>
    it.isCrossed ? 'crossed' : it.isReversed ? 'reversed' : 'upright';
  const orientZhOf = (it) =>
    it.isCrossed ? '橫置交錯' : it.isReversed ? '逆位' : '正位';

  // [步驟 9 全局觀] 大阿爾克那與四花色分布＋正逆位能量動態
  const { arcanaAndSuitPattern, energyDynamics, majorCount } =
    analyzeSpreadSuitAndArcanaOverview(drawnItems, reversedCount);

  const isDailyDraw = effectiveBrief.questionCategory === 'daily' && drawnItems.length === 1;
  const questionLead = isDailyDraw
    ? '先來看看你今天的整體運勢與最需要注意的事。'
    : cleanQ
      ? `回到你想問的核心——${cleanQ}。`
      : `從這組「${spread.name}」來看，`;

  let energyPreface = '';
  if (drawnItems.length === 1) {
    energyPreface = firstItem.deckCard.id.startsWith('major_')
      ? '這張大阿爾克那直接點出了今天最核心的能量主題。'
      : '這張牌細膩映照出今天日常節奏裡最值得留意的關鍵細節。';
  } else if (majorCount >= Math.max(2, Math.ceil(drawnItems.length * 0.35))) {
    energyPreface = `牌陣中出現了 ${majorCount} 張大阿爾克那，代表這件事正觸動你生命裡相當關鍵的轉折。`;
  } else if (reversedCount > drawnItems.length / 2) {
    energyPreface =
      '牌陣裡逆位牌偏多，代表不少情緒與想法還在心底醞釀，先不用急著逼自己馬上得出定論。';
  } else {
    energyPreface = '整組牌的流動相當清晰，事情的脈絡其實比你原本擔心的更有跡可循。';
  }

  // [步驟 1 & 11] questionAnswer
  const questionAnswer =
    drawnItems.length === 1
      ? `${questionLead}${energyPreface}落在「${firstItem.slot.label}」的《${firstItem.deckCard.zhName}》（${orientZhOf(firstItem)}）正輕聲提醒著：${lastMeaning}`
      : `${questionLead}${energyPreface}順著「${firstItem.slot.label}」的《${firstItem.deckCard.zhName}》一路走到「${lastItem.slot.label}」的《${lastItem.deckCard.zhName}》，牌面正輕聲提醒著：${lastMeaning}`;

  // [步驟 2～8] 逐張卡牌深度視覺判讀 cardReadings[]
  const cardReadings = drawnItems.map((item, idx) => {
    const enName = item.deckCard.enName;
    const zhName = item.deckCard.zhName;
    const shortMeaning = meaningOf(item);
    const slotFocus = effectiveBrief.slotFocusMap?.[idx]?.readingFocus || item.slot.hint;
    const visual = RWS_VISUAL_DETAILS_ZH[enName] || {
      element: `${zhName}的核心構圖`,
      scene: `牌面中呈現出《${zhName}》鮮明的象徵姿態`
    };

    const orientationMeaning = item.isCrossed
      ? `《${zhName}》以橫置交錯疊在核心牌之上，在「${item.slot.label}」位置不以單純正逆二分，而是直接點出你眼前正面交鋒的核心張力與突破口。`
      : item.isReversed
        ? `《${zhName}》以逆位落在「${item.slot.label}」（${item.slot.hint}），代表這股能量目前偏向內縮醞釀、稍有遲滯或用力過猛，提醒你先在這個環節放慢調適。`
        : `《${zhName}》以正位落在「${item.slot.label}」（${item.slot.hint}），代表這份能量正清晰而直接地推動著此處的局勢。`;

    return {
      slotIndex: idx,
      slotLabel: item.slot.label,
      cardId: item.deckCard.id,
      cardEnName: enName,
      cardZhName: zhName,
      orientation: orientCodeOf(item),
      orientationMeaning,
      salientObservations: [
        {
          element: visual.element,
          visualRelation: `${visual.scene}。畫面中主體與周遭環境形成的空間互動與視覺焦點格外鮮明。`,
          contextualAssociation: `對應到「${slotFocus.replace(/（.*）$/, '')}」，這個畫面細節映照出：${shortMeaning}`
        }
      ],
      slotSynthesis: shortMeaning
    };
  });

  // [步驟 9 跨牌對照] crossCardComparison ＆ [步驟 10 敘事整合] narrativeSynthesis
  let crossCardComparison = '';
  const paragraphs = [];

  if (spread.id === 'single_guidance_1' && drawnItems.length === 1) {
    crossCardComparison = isDailyDraw
      ? `單張《${firstItem.deckCard.zhName}》將今日能量收束於單一明確焦點，畫面中的「${cardReadings[0].salientObservations[0].element}」正是今天順流與否的觀察指標。`
      : `單張《${firstItem.deckCard.zhName}》純粹聚焦當下心態，畫面裡的「${cardReadings[0].salientObservations[0].element}」直接回應了你此刻最需要的定錨。`;

    if (isDailyDraw) {
      const cautionNote = firstItem.isReversed
        ? '今天特別要注意別因為一時心急或過度勉強自己而打亂步調，遇到卡頓的地方先停下來深呼吸，留一點彈性給自己。'
        : '今天只要順著這份穩定的能量推進即可，特別留意別讓瑣碎雜音分散了你原本清晰的專注力。';
      paragraphs.push(
        `就今日整體運勢而言，《${firstItem.deckCard.zhName}》（${orientZhOf(firstItem)}）帶來的主軸是：${meaningOf(firstItem)}${cautionNote}`
      );
    } else {
      paragraphs.push(
        `單張牌的力量在於純粹聚焦。《${firstItem.deckCard.zhName}》以${orientZhOf(firstItem)}出現，並不是要你立刻做出劇烈改變，而是邀請你在面對眼前的事時，先校準好自己的呼吸與視角——${meaningOf(firstItem)}`
      );
    }
  } else if (spread.id === 'mind_body_spirit_3' && drawnItems.length >= 3) {
    const [mind, heart, spirit] = drawnItems;
    crossCardComparison = `下排「${mind.slot.label}」《${mind.deckCard.zhName}》與「${heart.slot.label}」《${heart.deckCard.zhName}》形成頭腦與內心的雙向對照，再由頂端「${spirit.slot.label}」《${spirit.deckCard.zhName}》收束整合。`;
    paragraphs.push(
      `先對照下排的心智與情感：頭腦層面的「${mind.slot.label}」是《${mind.deckCard.zhName}》（${orientZhOf(mind)}），${meaningOf(mind)}而心底真實感受的「${heart.slot.label}」則是《${heart.deckCard.zhName}》（${orientZhOf(heart)}），${meaningOf(heart)}`
    );
    paragraphs.push(
      `當理智與情感之間出現微妙張力時，頂端的「${spirit.slot.label}」《${spirit.deckCard.zhName}》為你指出了整合兩者的出口：${meaningOf(spirit)}`
    );
  } else if (spread.id === 'four_elements_4' && drawnItems.length >= 4) {
    const [fire, water, air, earth] = drawnItems;
    crossCardComparison = `上下軸「${fire.slot.label}」《${fire.deckCard.zhName}》與「${earth.slot.label}」《${earth.deckCard.zhName}》對照出行動動機與現實落地的落差；左右軸「${water.slot.label}」與「${air.slot.label}」則平衡著感受與策略。`;
    paragraphs.push(
      `從行動與感受來看，「${fire.slot.label}」的《${fire.deckCard.zhName}》顯示你的推進力目前${meaningOf(fire)}而「${water.slot.label}」的《${water.deckCard.zhName}》則映照出人際與情緒面上${meaningOf(water)}`
    );
    paragraphs.push(
      `再對照思維與現實落地：「${air.slot.label}」的《${air.deckCard.zhName}》提醒策略上${meaningOf(air)}最終匯聚到「${earth.slot.label}」的《${earth.deckCard.zhName}》，說明只要穩住節奏，現實層面將走向：${meaningOf(earth)}`
    );
  } else if (spread.id === 'relationship_mirror_4' && drawnItems.length >= 4) {
    const [selfCard, otherCard, issueCard, futureCard] = drawnItems;
    crossCardComparison = `上排你的《${selfCard.deckCard.zhName}》與對方的《${otherCard.deckCard.zhName}》形成鏡像映照，顯示雙方在姿態與節奏上的異同；而下排《${issueCard.deckCard.zhName}》正是通往《${futureCard.deckCard.zhName}》的關鍵門檻。`;
    paragraphs.push(
      `先對照你們雙方的狀態：代表你的「${selfCard.slot.label}」是《${selfCard.deckCard.zhName}》（${orientZhOf(selfCard)}），${meaningOf(selfCard)}而在「${otherCard.slot.label}」出現的《${otherCard.deckCard.zhName}》（${orientZhOf(otherCard)}），則反映出對方目前${meaningOf(otherCard)}`
    );
    paragraphs.push(
      `夾在中間的「${issueCard.slot.label}」是《${issueCard.deckCard.zhName}》（${orientZhOf(issueCard)}），點出真正需要跨過去的地方在於：${meaningOf(issueCard)}順著這條線索走到「${futureCard.slot.label}」的《${futureCard.deckCard.zhName}》，只要願意先鬆開緊繃的預設，互動空間就會慢慢打開。`
    );
  } else if (spread.id === 'two_paths_5' && drawnItems.length >= 5) {
    const [core, pA1, pB1, pA2, pB2] = drawnItems;
    crossCardComparison = `以底部「${core.slot.label}」《${core.deckCard.zhName}》為價值判準，左翼 A 路線（《${pA1.deckCard.zhName}》➔《${pA2.deckCard.zhName}》）與右翼 B 路線（《${pB1.deckCard.zhName}》➔《${pB2.deckCard.zhName}》）呈現出截然不同的節奏與代價。`;
    paragraphs.push(
      `位在「${core.slot.label}」的《${core.deckCard.zhName}》（${orientZhOf(core)}），先照見了你面對抉擇時最在意的內在重心：${meaningOf(core)}`
    );
    paragraphs.push(
      `如果往選項 A 走，從《${pA1.deckCard.zhName}》到《${pA2.deckCard.zhName}》會先經歷「${meaningOf(pA1)}」，最後走向「${meaningOf(pA2)}」；而若選擇選項 B，從《${pB1.deckCard.zhName}》延伸到《${pB2.deckCard.zhName}》，過程則是「${meaningOf(pB1)}」，並帶來「${meaningOf(pB2)}」。兩條路沒有絕對的對錯，端看哪一種節奏更貼近你現階段真正想要的。`
    );
  } else if (spread.id === 'shadow_work_5' && drawnItems.length >= 5) {
    const [selfNow, mask, shadow, lesson, growth] = drawnItems;
    crossCardComparison = `左翼「${mask.slot.label}」《${mask.deckCard.zhName}》與右翼「${shadow.slot.label}」《${shadow.deckCard.zhName}》之間的張力，清楚揭示了外在逞強與內在脆弱如何拉扯著頂端的「${selfNow.slot.label}」《${selfNow.deckCard.zhName}》。`;
    paragraphs.push(
      `站在「${selfNow.slot.label}」的《${selfNow.deckCard.zhName}》，呈現出你此刻真實的狀態；然而在「${mask.slot.label}」的《${mask.deckCard.zhName}》與「${shadow.slot.label}」的《${shadow.deckCard.zhName}》之間，能看見你習慣在外人面前維持的姿態，其實正悄悄壓抑著心底那份不安：${meaningOf(shadow)}`
    );
    paragraphs.push(
      `這段反覆出現的功課，透過「${lesson.slot.label}」的《${lesson.deckCard.zhName}》溫柔點破：${meaningOf(lesson)}當你願意接納這份真實，「${growth.slot.label}」的《${growth.deckCard.zhName}》便會帶你走出舊迴圈。`
    );
  } else if (spread.id === 'horseshoe_7' && drawnItems.length >= 7) {
    const [past, now, hidden, obstacle, env, action, outcome] = drawnItems;
    crossCardComparison = `馬蹄鐵底部的「${obstacle.slot.label}」《${obstacle.deckCard.zhName}》與「${hidden.slot.label}」《${hidden.deckCard.zhName}》點出卡關根源，而「${action.slot.label}」《${action.deckCard.zhName}》正是扭轉「${outcome.slot.label}」《${outcome.deckCard.zhName}》的關鍵槓桿。`;
    paragraphs.push(
      `順著馬蹄鐵的脈絡來看，從「${past.slot.label}」的《${past.deckCard.zhName}》一路累積到「${now.slot.label}」的《${now.deckCard.zhName}》，背後其實還藏著一張你未必留意的「${hidden.slot.label}」《${hidden.deckCard.zhName}》——${meaningOf(hidden)}`
    );
    paragraphs.push(
      `目前卡在正中央的「${obstacle.slot.label}」是《${obstacle.deckCard.zhName}》（${orientZhOf(obstacle)}），加上「${env.slot.label}」《${env.deckCard.zhName}》的外在牽動，讓事情看似停滯；但破局樞紐就握在「${action.slot.label}」的《${action.deckCard.zhName}》手裡：${meaningOf(action)}只要踏出這一步，局勢便會順勢導向「${outcome.slot.label}」的《${outcome.deckCard.zhName}》。`
    );
  } else if (spread.id === 'venus_love_8' && drawnItems.length >= 8) {
    const [myHeart, theirHeart, myImpact, theirImpact, outerBlock, innerIssue, trend, guide] =
      drawnItems;
    crossCardComparison = `左右雙鏡像中，真心層（《${myHeart.deckCard.zhName}》對照《${theirHeart.deckCard.zhName}》）與表現層（《${myImpact.deckCard.zhName}》對照《${theirImpact.deckCard.zhName}》）顯現出心意與行動的落差；中央《${outerBlock.deckCard.zhName}》與《${innerIssue.deckCard.zhName}》更揭開了表面摩擦下的深層依附課題。`;
    paragraphs.push(
      `先做雙層鏡像對照：在真心層面，你的《${myHeart.deckCard.zhName}》與對方的《${theirHeart.deckCard.zhName}》映照出彼此心底的期待；而在實際互動上，你的《${myImpact.deckCard.zhName}》對照對方的《${theirImpact.deckCard.zhName}》，則顯現出相處節奏上的推拉——${meaningOf(theirImpact)}`
    );
    paragraphs.push(
      `再看表裡反差：表面看似卡在「${outerBlock.slot.label}」的《${outerBlock.deckCard.zhName}》，但真正沒說出口的其實是「${innerIssue.slot.label}」裡的《${innerIssue.deckCard.zhName}》：${meaningOf(innerIssue)}順著「${guide.slot.label}」《${guide.deckCard.zhName}》的調整，關係將逐步走向「${trend.slot.label}」的《${trend.deckCard.zhName}》。`
    );
  } else if (spread.id === 'celtic_cross_10' && drawnItems.length >= 10) {
    const [present, cross, root, past, crown, nearFuture, selfAtt, env, hopeFear, finalOut] =
      drawnItems;
    crossCardComparison = `左側十字中心《${present.deckCard.zhName}》與橫置《${cross.deckCard.zhName}》定調當下核心張力，心理縱軸（底層《${root.deckCard.zhName}》對照頂層《${crown.deckCard.zhName}》）與右側權杖四牌（《${selfAtt.deckCard.zhName}》一路匯流至《${finalOut.deckCard.zhName}》）共同交織出完整全局。`;
    paragraphs.push(
      `先看十字核心：「${present.slot.label}」的《${present.deckCard.zhName}》被「${cross.slot.label}」的《${cross.deckCard.zhName}》橫置交錯，直接點出你眼前的核心張力在於——${meaningOf(cross)}往深處對照心理縱軸，底層「${root.slot.label}」的《${root.deckCard.zhName}》與頭腦期盼的「${crown.slot.label}」《${crown.deckCard.zhName}》互為表裡，說明過去《${past.deckCard.zhName}》累積的能量，將在近期先迎來「${nearFuture.slot.label}」的《${nearFuture.deckCard.zhName}》。`
    );
    paragraphs.push(
      `再看右側權杖四牌的匯流：你抱持的「${selfAtt.slot.label}」《${selfAtt.deckCard.zhName}》與周遭「${env.slot.label}」《${env.deckCard.zhName}》相互牽動，加上心底「${hopeFear.slot.label}」的《${hopeFear.deckCard.zhName}》（${meaningOf(hopeFear)}），最終將整條長遠軌跡推向「${finalOut.slot.label}」的《${finalOut.deckCard.zhName}》。`
    );
  } else {
    crossCardComparison = `從起始位「${firstItem.slot.label}」《${firstItem.deckCard.zhName}》延伸至「${lastItem.slot.label}」《${lastItem.deckCard.zhName}》，前後牌面的能量轉折清楚串起了事件的因果脈絡。`;
    paragraphs.push(
      `把這幾張牌連起來看，從《${firstItem.deckCard.zhName}》走到《${lastItem.deckCard.zhName}》並不是突然的轉折，而是你慢慢沉澱心緒、重新拿回主導權的過程。眼前的停頓或猶豫，其實都在替下一步累積更踏實的底氣。`
    );
  }

  const narrativeSynthesis = paragraphs.join('\n\n');

  // [步驟 11 回應疑慮與具體建議] concernResponses[] ＆ actionableAdvice
  const adviceSourceItem =
    spread.id === 'horseshoe_7' && drawnItems[5]
      ? drawnItems[5]
      : spread.id === 'venus_love_8' && drawnItems[7]
        ? drawnItems[7]
        : lastItem;
  const adviceMeaning = meaningOf(adviceSourceItem);

  const concernResponses = concerns.map((cText, idx) => {
    const refItem = drawnItems[Math.min(idx, drawnItems.length - 1)];
    return {
      concern: cText,
      response: `從「${refItem.slot.label}」的《${refItem.deckCard.zhName}》（${orientZhOf(refItem)}）來看，${meaningOf(refItem)}只要看清這一點，就不必被原先的擔憂綁住手腳。`
    };
  });

  const actionableAdvice = isDailyDraw
    ? `今天出門或展開手邊的事情前，把《${adviceSourceItem.deckCard.zhName}》的提醒放在心上——${adviceMeaning}順著自己的步調穩穩前進，今天會是踏實而有收穫的一天。`
    : `接下來這段時間，不妨把重心放回「${adviceSourceItem.slot.label}」《${adviceSourceItem.deckCard.zhName}》給你的提醒——${adviceMeaning}不用急著在一天之內想通所有答案，先從能讓自己呼吸平穩下來的一小步開始，當心定下來了，方向自然會越來越清楚。`;

  // [步驟 12 能量彈性與變數說明] uncertainty
  const uncertaintyLevel =
    reversedCount > drawnItems.length / 2
      ? 'moderate'
      : spread.id === 'two_paths_5'
        ? 'moderate'
        : 'low';
  const uncertaintyNote =
    drawnItems.length === 1
      ? '牌面呈現的是今日最順流的能量提醒，當你保持覺察調整呼吸與步調，就能自在轉化當下的小插曲。'
      : '牌陣描繪的是順著當下心態與外在條件自然延伸的能量軌跡，而非固定不變的宿命；只要你從關鍵牌位開始微調做法，後續走向也會隨之打開新的可能。';

  return {
    questionAnswer,
    spreadOverview: {
      arcanaAndSuitPattern,
      energyDynamics
    },
    cardReadings,
    crossCardComparison,
    narrativeSynthesis,
    concernResponses,
    actionableAdvice,
    uncertainty: {
      level: uncertaintyLevel,
      note: uncertaintyNote
    }
  };
}

/**
 * 將標準 `ReadingResponsePayload` 轉為階段七對話框口語逐段顯示區塊
 */
export function readingResponseToSpokenSections(readingResult, isDailyDraw = false) {
  const slotHighlights = readingResult.cardReadings
    .map((cr, idx) => {
      const orientZh =
        cr.orientation === 'crossed'
          ? '橫置交錯'
          : cr.orientation === 'reversed'
            ? '逆位'
            : '正位';
      const obs = cr.salientObservations[0];
      return `${idx + 1}. ${cr.slotLabel}｜${cr.cardZhName}（${orientZh}）\n畫面焦點落在「${obs.element}」——${obs.contextualAssociation}`;
    })
    .join('\n\n');

  const synthesisText = isDailyDraw
    ? readingResult.narrativeSynthesis
    : `${readingResult.crossCardComparison}\n\n${readingResult.narrativeSynthesis}`;

  const concernLead =
    !isDailyDraw && readingResult.concernResponses?.length > 0
      ? `關於你心裡掛念的「${readingResult.concernResponses[0].concern}」，${readingResult.concernResponses[0].response}\n\n`
      : '';

  return [
    {
      title: '✦ 整體脈絡',
      body: `${readingResult.questionAnswer}\n\n${readingResult.spreadOverview.arcanaAndSuitPattern}`
    },
    {
      title: '✦ 牌面細節觀察',
      body: slotHighlights
    },
    {
      title: isDailyDraw ? '✦ 今日運勢與留意事項' : '✦ 跨牌呼應與脈絡串聯',
      body: synthesisText
    },
    {
      title: '✦ 給你的建議',
      body: `${concernLead}${readingResult.actionableAdvice}\n\n${readingResult.uncertainty.note}`
    }
  ];
}

/**
 * 相容匯出：回傳階段七口語顯示區塊陣列
 */
export function buildMockAiReadingSections(params) {
  const readingResult = buildReadingResponsePayload(params);
  const isDailyDraw =
    params.drawBrief?.questionCategory === 'daily' && params.drawnItems?.length === 1;
  return readingResponseToSpokenSections(readingResult, isDailyDraw);
}

const CONTEMPLATION_LINES_MULTI_ZH = [
  '好，這幾張牌的連結很有意思……先給我一點時間靜下來仔細想一下，馬上整理給你聽。',
  '嗯……我看見這幾張牌彼此呼應的方向了。先讓我稍微沉澱、理一下思緒，再慢慢跟你說。',
  '牌都到齊了呢，這組牌透露的訊息滿細膩的……先讓我靜靜思考一下，等我一下喔。'
];

const CONTEMPLATION_LINES_SINGLE_ZH = [
  '好，這張牌帶來的訊息很純粹……先讓我靜下心感受一下它想提醒你的事，馬上跟你說。',
  '嗯……我看見這張牌畫面裡的重點了。先讓我稍微沉澱一下思緒，再慢慢說給你聽喔。'
];

let contemplationCursor = 0;

/**
 * 階段七開場：索拉雅看著剛擺好的牌陣、準備閉眼沉思並等待後端 AI 解牌 API 時的溫暖過場話語
 */
export function getSorayaContemplationLine(cardCount = 3) {
  const pool = cardCount === 1 ? CONTEMPLATION_LINES_SINGLE_ZH : CONTEMPLATION_LINES_MULTI_ZH;
  const line = pool[contemplationCursor % pool.length];
  contemplationCursor += 1;
  return line;
}

/**
 * 階段七非同步解牌 API 介面：
 * 優先將標準 `ReadingRequestPayload` 送往後端 Gemini 4 (`gemini-4-neon` / `gemini-4-hydrogen`) `/api/read`
 * 進行 12 步深度視覺解牌；若尚未填入金鑰或網路異常，自動降級為內建 RWS 視覺解牌保底引擎。
 */
export async function sorayaReadSpread({
  drawBrief,
  crystallizedQuestion,
  spread,
  drawnItems
}) {
  const requestPayload = buildReadingRequestPayload({
    drawBrief,
    spread,
    drawnItems
  });
  const isDailyDraw =
    requestPayload.drawBrief.questionCategory === 'daily' && drawnItems.length === 1;

  const endpoint = resolveTarotApiEndpoint('/api/read');
  if (endpoint && typeof fetch === 'function') {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestPayload)
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.readingResult && Array.isArray(data.readingResult.cardReadings)) {
          const sections = readingResponseToSpokenSections(data.readingResult, isDailyDraw);
          return {
            readingResult: data.readingResult,
            sections,
            requestPayload,
            source: 'gemini',
            modelUsed: data.meta?.modelUsed || 'gemini-4-neon'
          };
        }
      } else {
        const errBody = await res.json().catch(() => ({}));
        console.info(
          '[Soraya] /api/read 未啟用或回傳非 200，自動切換離線解牌保底：',
          errBody.error || res.status
        );
      }
    } catch (err) {
      console.info('[Soraya] /api/read 連線失敗，自動切換離線解牌保底：', err?.message || err);
    }
  }

  await delay(350);
  const readingResult = buildReadingResponsePayload({
    drawBrief: requestPayload.drawBrief,
    crystallizedQuestion: requestPayload.drawBrief.coreQuestion || crystallizedQuestion,
    spread,
    drawnItems
  });
  const sections = readingResponseToSpokenSections(readingResult, isDailyDraw);
  return {
    readingResult,
    sections,
    requestPayload,
    source: 'offline-fallback',
    modelUsed: 'offline-rws-engine'
  };
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
