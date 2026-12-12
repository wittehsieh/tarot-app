/**
 * 索拉雅星光塔羅占卜室 — 全站多主題視覺管理系統 (Theme System)
 * -------------------------------------------------------------------------
 * 使用方式（由開發者單點控管）：
 * 1. 修改下方 `ACTIVE_THEME_ID`（例如 `'christmas'` 或 `'default'`），全站即自動套用該組主題的所有圖片與光影色票：
 *    - 開場 Loading 扉頁金框與詳細結果書頁金框
 *    - 問診與開場 2.5D 索拉雅四層景深舞台（帳篷背景、張眼、閉眼、前景桌面、前景雙手）
 *    - 3D 洗牌／抽牌絨布桌面貼圖、塔羅牌背貼圖與場景底光
 *    - 條漫解牌序幕四層舞台與 P03～P14 全套 12 張油畫分鏡
 * 2. 開發預覽亦支援網址參數覆寫（例如 `?theme=default` 或 `?theme=christmas`）。
 * 3. 未來新增節慶主題（如新年、萬聖節等），只需於 `public/assets/themes/<themeId>/` 放入同結構圖組並在 `THEME_MANIFESTS` 註冊即可。
 */

import defaultLoadingBookplateUrl from './assets/ui/loading_bookplate.webp';
import christmasLoadingBookplateUrl from './assets/ui/loading_bookplate_christmas.webp';

/** 開發者全站預設啟用主題 ID（可改為 'default' 切回原版星夜靛藍主題） */
export const ACTIVE_THEME_ID = 'christmas';

export const THEME_MANIFESTS = Object.freeze({
  default: Object.freeze({
    id: 'default',
    label: '星夜秘境（原版）',
    audio: Object.freeze({
      bgmUrl: './assets/audio/bgm_default.mp3'
    }),
    ui: Object.freeze({
      loadingBookplateUrl: defaultLoadingBookplateUrl
    }),
    character: Object.freeze({
      bgAlcove: './assets/character/bg_alcove.webp',
      bodyOpen: './assets/character/soraya_body_open.webp',
      bodyClose: './assets/character/soraya_body_close.webp',
      tableForeground: './assets/character/table_foreground.webp',
      armsFront: './assets/character/soraya_arms_front.webp'
    }),
    table3d: Object.freeze({
      desktopCloth: './assets/cards/desktop_web.jpg',
      cardBack: './assets/cards/card_back_web.jpg',
      sceneBgColor: '#070913',
      floorColor: '#080c18',
      rimLightColor: '#8ca6ff'
    }),
    webtoon: Object.freeze({
      firm_closeup: './assets/webtoon/p03_firm_closeup.jpg',
      look_cards_solemn: './assets/webtoon/p04_look_cards_solemn.jpg',
      silent_pause: './assets/webtoon/p05_silent_pause.jpg',
      hesitant_side: './assets/webtoon/p06_hesitant_side.jpg',
      reserved_over_shoulder: './assets/webtoon/p07_reserved_over_shoulder.jpg',
      solemn_medium: './assets/webtoon/p08_solemn_medium.jpg',
      empathetic_sigh: './assets/webtoon/p09_empathetic_sigh.jpg',
      hand_touch_card: './assets/webtoon/p10_hand_touch_card.jpg',
      insight_spark: './assets/webtoon/p11_insight_spark.jpg',
      gentle_warm: './assets/webtoon/p12_gentle_warm.jpg',
      lean_whisper: './assets/webtoon/p13_lean_whisper.jpg',
      closing_peace: './assets/webtoon/p14_closing_peace.jpg'
    })
  }),

  christmas: Object.freeze({
    id: 'christmas',
    label: '冬至聖誕星光（Yuletide Mystique）',
    audio: Object.freeze({
      bgmUrl: './assets/themes/christmas/audio/bgm_christmas.mp3'
    }),
    ui: Object.freeze({
      loadingBookplateUrl: christmasLoadingBookplateUrl
    }),
    character: Object.freeze({
      bgAlcove: './assets/themes/christmas/character/bg_alcove.webp',
      bodyOpen: './assets/themes/christmas/character/soraya_body_open.webp',
      bodyClose: './assets/themes/christmas/character/soraya_body_close.webp',
      tableForeground: './assets/themes/christmas/character/table_foreground.webp',
      armsFront: './assets/themes/christmas/character/soraya_arms_front.webp'
    }),
    table3d: Object.freeze({
      desktopCloth: './assets/themes/christmas/cards/desktop_web.jpg',
      cardBack: './assets/themes/christmas/cards/card_back_web.jpg',
      sceneBgColor: '#050907',
      floorColor: '#060d0a',
      rimLightColor: '#86bfa5'
    }),
    webtoon: Object.freeze({
      firm_closeup: './assets/themes/christmas/webtoon/p03_firm_closeup.jpg',
      look_cards_solemn: './assets/themes/christmas/webtoon/p04_look_cards_solemn.jpg',
      silent_pause: './assets/themes/christmas/webtoon/p05_silent_pause.jpg',
      hesitant_side: './assets/themes/christmas/webtoon/p06_hesitant_side.jpg',
      reserved_over_shoulder: './assets/themes/christmas/webtoon/p07_reserved_over_shoulder.jpg',
      solemn_medium: './assets/themes/christmas/webtoon/p08_solemn_medium.jpg',
      empathetic_sigh: './assets/themes/christmas/webtoon/p09_empathetic_sigh.jpg',
      hand_touch_card: './assets/themes/christmas/webtoon/p10_hand_touch_card.jpg',
      insight_spark: './assets/themes/christmas/webtoon/p11_insight_spark.jpg',
      gentle_warm: './assets/themes/christmas/webtoon/p12_gentle_warm.jpg',
      lean_whisper: './assets/themes/christmas/webtoon/p13_lean_whisper.jpg',
      closing_peace: './assets/themes/christmas/webtoon/p14_closing_peace.jpg'
    })
  })
});

function detectInitialThemeId() {
  try {
    if (typeof window !== 'undefined' && window.location?.search) {
      const q = new URLSearchParams(window.location.search).get('theme');
      if (q && THEME_MANIFESTS[q]) {
        return q;
      }
    }
  } catch (_) {}
  return THEME_MANIFESTS[ACTIVE_THEME_ID] ? ACTIVE_THEME_ID : 'default';
}

let currentThemeId = detectInitialThemeId();

export function getThemeById(themeId) {
  return THEME_MANIFESTS[themeId] || THEME_MANIFESTS.default;
}

export function getActiveTheme() {
  return getThemeById(currentThemeId);
}

/**
 * 將主題套用至 DOM（同步更新 body[data-theme] 與階段 7 條漫序幕的四層靜態舞台圖層）
 */
export function applyThemeToDom(theme = getActiveTheme()) {
  if (typeof document === 'undefined') return theme;

  if (document.documentElement) {
    document.documentElement.dataset.theme = theme.id;
  }
  if (document.body) {
    document.body.dataset.theme = theme.id;
  }

  const sceneRoot = document.querySelector('#webtoon-awakening-stage .unified-soraya-scene');
  if (sceneRoot) {
    const bgEl = sceneRoot.querySelector('.scene-bg-alcove');
    const closedEl = sceneRoot.querySelector('.soraya-eyes-closed');
    const openEl = sceneRoot.querySelector('.soraya-eyes-open');
    const tableEl = sceneRoot.querySelector('.scene-table-fg');
    const armsEl = sceneRoot.querySelector('.scene-arms-front img');

    if (bgEl) bgEl.src = theme.character.bgAlcove;
    if (closedEl) closedEl.src = theme.character.bodyClose;
    if (openEl) openEl.src = theme.character.bodyOpen;
    if (tableEl) tableEl.src = theme.character.tableForeground;
    if (armsEl) armsEl.src = theme.character.armsFront;
  }

  return theme;
}

export function setActiveTheme(nextThemeId) {
  if (!THEME_MANIFESTS[nextThemeId]) return getActiveTheme();
  currentThemeId = nextThemeId;
  return applyThemeToDom(getActiveTheme());
}
