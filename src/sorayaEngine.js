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
 * 偵測對話內容所屬主題與明確度（依據 tarot-divination Skill 三要素判準）
 */
function analyzeDialogueContext(userTexts) {
  const joined = userTexts.join(' ').trim();
  const latest = (userTexts[userTexts.length - 1] || '').trim();

  const hasChoice =
    /(還是|或者|或是|猶豫|二選一|二擇一|兩難|選哪|哪一個|該不該|要不要|去留|離職|跳槽|轉職|換工作|留任|告白|搬家|兩條路|兩個選擇|offer)/i.test(
      joined
    );
  const hasLove =
    /(感情|愛情|戀愛|曖昧|喜歡|暗戀|前任|前男友|前女友|複合|復合|分手|男友|女友|另一半|伴侶|老公|老婆|婚姻|結婚|桃花|單身|脫單|暈船|冷淡|已讀|對象|交往|約會)/.test(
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
    /(整體|全面|全方位|財務|金錢|財運|資源|規劃|計畫|平衡|檢視)/.test(joined);
  const hasVagueFortune =
    /^(我想問|想問|問|算|看)?(最近|今年|本月|下個月|近期)?(的)?(整體)?(運勢|感情|愛情|工作|事業|財運|學業|人際|桃花)(好不好|如何|怎樣|怎麼樣)?[？?！!。～~]*$/.test(
      joined
    );

  // 具體情境訊號：提及特定角色／時間背景／事件狀態
  const hasSpecificContext =
    /(曖昧|前任|前男|前女|男友|女友|伴侶|老公|老婆|單身|同事|主管|合夥|面試|專案|創業|離職|轉職|跳槽|搬家|考試|新公司|現職|兩個月|三個月|半年|最近變|突然|一直|目前在|考慮|拿到)/.test(
      joined
    ) || joined.length >= 22;

  // 核心探索焦點訊號：想了解什麼面向
  const hasFocusAngle =
    /(想法|心態|怎麼想|走向|發展|結果|未來|建議|怎麼做|該怎麼|好不好|適不適合|機會|可能|原因|盲點|阻礙|課題|選哪|比較|突破)/.test(
      joined
    ) || hasChoice;

  // 宿命／極短是非題偵測
  const isPureYesNoShort =
    joined.length <= 12 && /(會不會|是不是|能不能|有沒有|嗎|呢)[？?]*$/.test(latest);

  return {
    joined,
    latest,
    totalLen: joined.length,
    turnCount: userTexts.length,
    hasChoice,
    hasLove,
    hasInterpersonal,
    hasCareer,
    hasInner,
    hasHolistic,
    hasVagueFortune,
    hasSpecificContext,
    hasFocusAngle,
    isPureYesNoShort
  };
}

/**
 * 依據問題結構挑選最適合的 3D 牌陣（對齊 stage2-spread-catalog.md 決策樹）
 */
function selectBestSpread(ctx) {
  if (ctx.hasChoice) {
    return {
      spreadId: 'two_paths_5',
      reason: '你的心裡正站在兩條道路的交叉口，用「二擇一抉擇牌陣」能同時攤開兩個方向各自的過程與結果，幫你安心做決定。'
    };
  }
  if ((ctx.hasLove && !/(單身|脫單|新對象|新桃花)/.test(ctx.joined)) || (ctx.hasInterpersonal && /(對方|他|她|合夥|主管|同事)/.test(ctx.joined))) {
    return {
      spreadId: 'relationship_mirror_4',
      reason: '這件事牽動著兩個人的互動，用「關係對鏡四牌陣」能同時映照你與對方的真實狀態、中間的課題與接下來的走向。'
    };
  }
  if (ctx.hasInner && !ctx.hasCareer && !ctx.hasHolistic) {
    return {
      spreadId: 'mind_body_spirit_3',
      reason: '想先陪你梳理內在的聲音，用「身心靈三角牌陣」能溫柔看見你的理性思緒、真實感受與高我給你的指引。'
    };
  }
  if (ctx.hasHolistic || (ctx.hasCareer && /(創業|開店|專案|規劃|資源|全面)/.test(ctx.joined))) {
    return {
      spreadId: 'four_elements_4',
      reason: '這件事適合從行動力、人際感受、策略思維與現實資源四個面向一起盤點，「四元素平衡牌陣」最能幫你看清全局。'
    };
  }
  return {
    spreadId: 'time_flow_3',
    reason: '我們用經典的「時間之流三牌陣」，順著過去的脈絡、當下的核心狀態，一路看見接下來自然延伸的發展方向。'
  };
}

/**
 * 將多輪對話自然收斂成一句清晰完整的繁體中文占卜問題
 */
function buildCrystallizedQuestion(userTexts, ctx, spreadId) {
  const cleanParts = userTexts
    .map((t) => t.replace(/[？?！!。]+$/g, '').trim())
    .filter(Boolean);

  if (cleanParts.length === 1 && cleanParts[0].length >= 16) {
    return `${cleanParts[0]}？`;
  }

  const combinedSummary = cleanParts.join('，');
  if (spreadId === 'two_paths_5') {
    return `關於「${combinedSummary}」，兩個選擇各自會經歷什麼樣的過程與結果？`;
  }
  if (spreadId === 'relationship_mirror_4') {
    return `關於「${combinedSummary}」，我與對方目前的真實狀態、彼此之間的課題及未來走向為何？`;
  }
  if (spreadId === 'mind_body_spirit_3') {
    return `面對「${combinedSummary}」，我目前的思緒盲點、內心真實渴望與接下來的調適指引為何？`;
  }
  if (spreadId === 'four_elements_4') {
    return `針對「${combinedSummary}」，在行動、情感人際、思考策略與現實資源四個面向的指引為何？`;
  }
  return `關於「${combinedSummary}」，過去的影響脈絡、當下的核心處境與接下來的發展方向為何？`;
}

/**
 * 針對「對話框上方牌陣點擊拿近」：回傳該張牌在當前牌陣指定牌位中的專屬意義解析
 */
export function getCardInSpreadMeaningZh(item, slotIdx, spread) {
  const enName = item.deckCard.enName;
  const zhName = item.deckCard.zhName;
  const orientZh = item.isReversed ? '逆位' : '正位';
  const shortMeaning = getCardShortMeaningZh(enName, item.isReversed);
  const visual = RWS_VISUAL_DETAILS_ZH[enName] || {
    element: `${zhName}的核心構圖`,
    scene: `牌面中呈現出《${zhName}》鮮明的象徵姿態與能量流動`
  };

  const orientTone = item.isReversed
    ? '以逆位落在此處，代表這股能量目前較偏向內在拉扯、尚未完全釋放，或提醒你留意過度與失衡之處。'
    : '以正位落在此處，代表這股能量正清晰而直接地在這個環節發揮關鍵影響。';

  return {
    slotBadge: `第 ${slotIdx + 1} 張 ·【${item.slot.label}】`,
    cardTitle: `${zhName}（${orientZh}）`,
    slotRole: `${spread ? spread.name : '牌陣'}｜${item.slot.hint}`,
    meaningText: `在代表「${item.slot.label}」（${item.slot.hint}）的位置出現《${zhName}》${orientZh}，核心訊息是：${shortMeaning}${orientTone}牌面上的「${visual.element}」也正呼應著你在此處的狀態。`
  };
}

/**
 * 階段一：索拉雅純文字問診與牌陣推薦（離線智慧引擎，遵循 tarot-divination Skill）
 * @param {Array<{role: 'assistant'|'user', text: string}>} messages
 */
export async function sorayaConsult(messages) {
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
      crystallizedQuestion: null,
      recommendedSpreadId: null,
      spreadReason: null
    };
  }

  // 問題已明確（或滿 3 輪由索拉雅溫柔協助收斂定題）
  const { spreadId, reason } = selectBestSpread(ctx);
  const spread = findSpreadById(spreadId);
  const crystallizedQuestion = buildCrystallizedQuestion(userTexts, ctx, spreadId);

  const reply =
    ctx.turnCount === 1
      ? `你的問題非常清楚，我已經感受到這件事對你的份量了。${reason}準備好的話，請點擊下方的「開始洗牌」，先將手輕放在牌組上靜心默念吧。`
      : `謝謝你慢慢把心裡的話梳理出來，現在方向已經非常明確了。${reason}接下來就交給你的直覺，請點擊下方的「開始洗牌」吧。`;

  return {
    status: 'ready',
    reply,
    missingAspects: [],
    crystallizedQuestion,
    recommendedSpreadId: spread.id,
    spreadName: spread.name,
    spreadReason: reason
  };
}

/**
 * 階段四：產生索拉雅解牌結構化內容（目前先以擬真本地假資料即時串流呈現，後續可直接替換為真實 LLM 串流 API）
 */
export function buildMockAiReadingSections({ crystallizedQuestion, spread, drawnItems }) {
  const cleanQ = (crystallizedQuestion || '').replace(/[？?]+$/g, '').trim();
  const reversedCount = drawnItems.filter((it) => it.isReversed).length;
  const majorCount = drawnItems.filter((it) => it.deckCard.id.startsWith('major_')).length;

  const firstItem = drawnItems[0];
  const lastItem = drawnItems[drawnItems.length - 1];
  const lastMeaning = getCardShortMeaningZh(lastItem.deckCard.enName, lastItem.isReversed);

  let energyPreface = '';
  if (majorCount >= 2) {
    energyPreface = `這次牌陣中浮現了 ${majorCount} 張大阿爾克那，代表這件事正觸動你生命裡相當關鍵的轉折課題。`;
  } else if (reversedCount > drawnItems.length / 2) {
    energyPreface =
      '牌陣裡出現較多逆位牌，顯示許多情緒與推進力還在心底醞釀或處於調整期，先不用逼自己立刻看到定論。';
  } else {
    energyPreface = '整體牌面的能量流動相當順暢清晰，事情的脈絡其實比你原本擔心的更有跡可循。';
  }

  const questionLead = cleanQ ? `針對你想釐清的問題——${cleanQ}。` : `透過這組「${spread.name}」，`;
  const summaryBody = `${questionLead}${energyPreface}從起始「${firstItem.slot.label}」的《${firstItem.deckCard.zhName}》一路推進到「${lastItem.slot.label}」的《${lastItem.deckCard.zhName}》，牌面正溫柔地映照出：${lastMeaning}`;

  const slotDetailsBody = drawnItems
    .map((item, idx) => {
      const enName = item.deckCard.enName;
      const zhName = item.deckCard.zhName;
      const orientZh = item.isReversed ? '逆位' : '正位';
      const shortMeaning = getCardShortMeaningZh(enName, item.isReversed);
      const visual = RWS_VISUAL_DETAILS_ZH[enName] || {
        element: `${zhName}的核心構圖`,
        scene: `牌面中呈現出《${zhName}》鮮明的象徵姿態`
      };
      return `【${idx + 1}. ${item.slot.label}｜${zhName}（${orientZh}）】\n牌面焦點在「${visual.element}」——${visual.scene}。落在此牌位提醒著你：${shortMeaning}`;
    })
    .join('\n\n');

  const paragraphs = [];
  if (spread.id === 'relationship_mirror_4' && drawnItems.length >= 4) {
    const [selfCard, otherCard, issueCard, futureCard] = drawnItems;
    paragraphs.push(
      `先對照雙方的鏡像位置：代表你的「${selfCard.slot.label}」是《${selfCard.deckCard.zhName}》（${selfCard.isReversed ? '逆位' : '正位'}），${getCardShortMeaningZh(selfCard.deckCard.enName, selfCard.isReversed)}而對映在「${otherCard.slot.label}」的《${otherCard.deckCard.zhName}》（${otherCard.isReversed ? '逆位' : '正位'}），則顯示對方目前${getCardShortMeaningZh(otherCard.deckCard.enName, otherCard.isReversed)}兩張牌對照之下，能看見彼此節奏與表達方式上的微妙落差。`
    );
    paragraphs.push(
      `橫在中間的「${issueCard.slot.label}」抽到《${issueCard.deckCard.zhName}》（${issueCard.isReversed ? '逆位' : '正位'}），點出真正需要跨越的功課在於：${getCardShortMeaningZh(issueCard.deckCard.enName, issueCard.isReversed)}順著這股脈絡走向「${futureCard.slot.label}」的《${futureCard.deckCard.zhName}》，只要願意先鬆開緊繃的預設，互動空間便會自然打開。`
    );
  } else if (spread.id === 'two_paths_5' && drawnItems.length >= 5) {
    const [core, pA1, pB1, pA2, pB2] = drawnItems;
    paragraphs.push(
      `位於底部「${core.slot.label}」的《${core.deckCard.zhName}》（${core.isReversed ? '逆位' : '正位'}），先點出了你面對抉擇時最核心的內在狀態：${getCardShortMeaningZh(core.deckCard.enName, core.isReversed)}`
    );
    paragraphs.push(
      `往左側看選項 A，從《${pA1.deckCard.zhName}》到《${pA2.deckCard.zhName}》預示著：${getCardShortMeaningZh(pA1.deckCard.enName, pA1.isReversed)}最終走向「${getCardShortMeaningZh(pA2.deckCard.enName, pA2.isReversed)}」；而右側選項 B 從《${pB1.deckCard.zhName}》延伸至《${pB2.deckCard.zhName}》，則會經歷「${getCardShortMeaningZh(pB1.deckCard.enName, pB1.isReversed)}」，並帶來「${getCardShortMeaningZh(pB2.deckCard.enName, pB2.isReversed)}」。你可以點擊上方牌陣任一張牌細看兩條路徑的細節差異。`
    );
  } else {
    paragraphs.push(
      `把整個「${spread.name}」串聯起來看，從《${firstItem.deckCard.zhName}》過渡到《${lastItem.deckCard.zhName}》並不是毫無來由的跳躍，而是你內在狀態逐步沉澱、重新找回主導權的調頻過程。眼前的停頓或猶豫，其實都在替下一步累積更踏實的底氣。`
    );
  }

  const adviceBody = `接下來的這段日子，不妨把重心先放回《${lastItem.deckCard.zhName}》給你的溫柔提醒——${lastMeaning}不需要逼自己一天之內想通所有細節，先從能讓你自己呼吸變平穩的一小步開始，當內在重心穩住了，答案自然會在行動中浮現。`;

  return [
    { title: '✦ 核心總結', body: summaryBody },
    { title: '✦ 各牌位視覺與牌義解析', body: slotDetailsBody },
    { title: '✦ 牌陣整體脈絡串聯', body: paragraphs.join('\n\n') },
    { title: '✦ 索拉雅的溫柔建議', body: adviceBody }
  ];
}

const CONTEMPLATION_LINES_ZH = [
  '牌都已經攤開在燭光下了呢……先給我一點時間閉上眼，靜靜感受這幾張牌之間的呼應與流動，再慢慢說給你聽。',
  '這幾張牌擺在一起的畫面很有意思……先讓我合上雙眼沉澱片刻，細細傾聽牌面彼此交織的訊息，再替你梳理清楚。',
  '你的心念已經很清晰地映在牌陣裡了……請稍等我一下，讓我閉上眼專心感受每個牌位的連結，馬上為你細細道來。'
];

let contemplationCursor = 0;

/**
 * 階段七開場：索拉雅看著剛擺好的牌陣、準備閉眼沉思並等待後端 AI 解牌 API 時的溫暖過場話語
 */
export function getSorayaContemplationLine() {
  const line = CONTEMPLATION_LINES_ZH[contemplationCursor % CONTEMPLATION_LINES_ZH.length];
  contemplationCursor += 1;
  return line;
}

/**
 * 階段七非同步解牌 API 介面：
 * 後續串接真實 LLM API 時，僅需在此處替換為 `fetch(...)` 回傳相同 `{ sections }` 結構即可無縫銜接閉眼等待動畫。
 */
export async function sorayaReadSpread({ crystallizedQuestion, spread, drawnItems }) {
  // 模擬網路請求基礎回傳（外層流程會確保在索拉雅說完沉思台詞後至少閉眼等待 2 秒，若真實 API 較慢則自然等到 API 完成）
  await delay(350);
  const sections = buildMockAiReadingSections({
    crystallizedQuestion,
    spread,
    drawnItems
  });
  return { sections };
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
