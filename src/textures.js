import * as THREE from 'three';

/**
 * 建立對稱式燙金塔羅牌背貼圖與金屬粗糙度貼圖（免外部圖片、離線秒開）
 */
export function createTarotBackTextures() {
  const w = 512;
  const h = 896;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = w;
  colorCanvas.height = h;
  const ctx = colorCanvas.getContext('2d');

  // 金屬度遮罩畫布（金色線條區域反光更明顯）
  const metalCanvas = document.createElement('canvas');
  metalCanvas.width = w;
  metalCanvas.height = h;
  const mCtx = metalCanvas.getContext('2d');

  // 1. 底色：深午夜靛藍漸層
  const bgGrad = ctx.createLinearGradient(0, 0, w, h);
  bgGrad.addColorStop(0, '#161129');
  bgGrad.addColorStop(0.5, '#1e1638');
  bgGrad.addColorStop(1, '#130e24');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  mCtx.fillStyle = '#141414'; // 非金屬紙面基底
  mCtx.fillRect(0, 0, w, h);

  // 2. 細緻亞麻紙紋噪點
  ctx.save();
  for (let i = 0; i < 3600; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const alpha = Math.random() * 0.035;
    ctx.fillStyle = i % 2 === 0 ? `rgba(255,240,200,${alpha})` : `rgba(0,0,0,${alpha * 1.4})`;
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.restore();

  // 金箔漸層筆刷
  const goldGrad = ctx.createLinearGradient(0, 0, w, h);
  goldGrad.addColorStop(0, '#f3d796');
  goldGrad.addColorStop(0.3, '#cfa052');
  goldGrad.addColorStop(0.5, '#fae4ad');
  goldGrad.addColorStop(0.75, '#b8863b');
  goldGrad.addColorStop(1, '#eccb82');

  // 輔助函式：同時繪製到顏色貼圖與金屬貼圖
  const drawFoil = (drawFn) => {
    ctx.save();
    ctx.strokeStyle = goldGrad;
    ctx.fillStyle = goldGrad;
    drawFn(ctx);
    ctx.restore();

    mCtx.save();
    mCtx.strokeStyle = '#ffffff';
    mCtx.fillStyle = '#ffffff';
    drawFn(mCtx);
    mCtx.restore();
  };

  // 左上角預留一個極小純金區塊 (0..8, 0..8) 供卡牌燙金側邊 UV 取樣，外框同時包覆
  ctx.fillStyle = '#d4a656';
  ctx.fillRect(0, 0, 12, 12);
  mCtx.fillStyle = '#ffffff';
  mCtx.fillRect(0, 0, 12, 12);

  // 3. 外層與內層古典雙幾何邊框
  drawFoil((c) => {
    c.lineWidth = 8;
    roundRectPath(c, 22, 22, w - 44, h - 44, 24);
    c.stroke();

    c.lineWidth = 2.5;
    roundRectPath(c, 36, 36, w - 72, h - 72, 16);
    c.stroke();

    c.lineWidth = 1.5;
    roundRectPath(c, 48, 48, w - 96, h - 96, 10);
    c.stroke();
  });

  // 4. 四角星芒雕花（上下左右完全對稱）
  const corners = [
    [66, 66],
    [w - 66, 66],
    [66, h - 66],
    [w - 66, h - 66]
  ];
  drawFoil((c) => {
    c.lineWidth = 2;
    for (const [cx, cy] of corners) {
      c.beginPath();
      c.arc(cx, cy, 12, 0, Math.PI * 2);
      c.stroke();
      drawStar(c, cx, cy, 4, 9, 3);
    }
  });

  // 5. 菱形格紋暗底線
  ctx.save();
  ctx.beginPath();
  roundRectPath(ctx, 52, 52, w - 104, h - 104, 8);
  ctx.clip();
  ctx.strokeStyle = 'rgba(218, 176, 98, 0.11)';
  ctx.lineWidth = 1;
  const step = 44;
  for (let y = -w; y < h + w; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y + w);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(w, y);
    ctx.lineTo(0, y + w);
    ctx.stroke();
  }
  ctx.restore();

  // 6. 中心神聖幾何星盤與八芒星（完全上下對稱）
  const cx = w / 2;
  const cy = h / 2;

  drawFoil((c) => {
    // 外雙圓環
    c.lineWidth = 3;
    c.beginPath();
    c.arc(cx, cy, 146, 0, Math.PI * 2);
    c.stroke();

    c.lineWidth = 1.5;
    c.beginPath();
    c.arc(cx, cy, 132, 0, Math.PI * 2);
    c.stroke();

    // 刻度放射線
    for (let i = 0; i < 24; i++) {
      const ang = (i * Math.PI * 2) / 24;
      const r1 = i % 2 === 0 ? 114 : 122;
      const r2 = 132;
      c.beginPath();
      c.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      c.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2);
      c.stroke();
    }

    // 八芒星
    drawStar(c, cx, cy, 8, 108, 42);

    // 中心太陽圓核
    c.beginPath();
    c.arc(cx, cy, 22, 0, Math.PI * 2);
    c.fill();
  });

  // 7. 上下對稱弦月與星辰
  for (const dir of [-1, 1]) {
    const my = cy + dir * 245;
    drawFoil((c) => {
      c.save();
      c.translate(cx, my);
      if (dir === 1) c.scale(1, -1);

      // 弦月
      c.beginPath();
      c.arc(0, 0, 44, 0, Math.PI * 2);
      c.arc(0, -14, 38, 0, Math.PI * 2, true);
      c.fill();

      // 弦月伴星
      drawStar(c, 0, -22, 4, 14, 4);

      // 連接中軸的菱形飾線
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(0, 56);
      c.lineTo(0, 92);
      c.stroke();

      c.restore();
    });
  }

  const colorTex = new THREE.CanvasTexture(colorCanvas);
  colorTex.colorSpace = THREE.SRGBColorSpace;
  colorTex.anisotropy = 4;

  const metalTex = new THREE.CanvasTexture(metalCanvas);
  metalTex.anisotropy = 2;

  return { colorTex, metalTex };
}

/**
 * 建立神秘絲絨牌桌貼圖（含中央淡金色星盤陣紋）
 */
export function createTableTexture() {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const cx = size / 2;
  const cy = size / 2;

  // 深紫檀絲絨放射漸層
  const grad = ctx.createRadialGradient(cx, cy, 40, cx, cy, size * 0.65);
  grad.addColorStop(0, '#261938');
  grad.addColorStop(0.55, '#191026');
  grad.addColorStop(1, '#0d0814');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // 絲絨微纖維質感
  for (let i = 0; i < 16000; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const a = Math.random() * 0.04;
    ctx.fillStyle = i % 2 === 0 ? `rgba(255,230,255,${a})` : `rgba(0,0,0,${a * 1.6})`;
    ctx.fillRect(x, y, 2, 2);
  }

  // 桌面暗金星盤底紋
  ctx.strokeStyle = 'rgba(218, 178, 106, 0.14)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 290, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, cy, 272, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, 165, 0, Math.PI * 2);
  ctx.stroke();

  // 十二宮方位線
  for (let i = 0; i < 12; i++) {
    const ang = (i * Math.PI * 2) / 12;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ang) * 165, cy + Math.sin(ang) * 165);
    ctx.lineTo(cx + Math.cos(ang) * 290, cy + Math.sin(ang) * 290);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 建立柔和卡牌接觸陰影貼圖（極低手機 GPU 負擔，取代昂貴的動態 ShadowMap）
 */
export function createCardShadowTexture() {
  const w = 128;
  const h = 200;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, w, h);
  ctx.filter = 'blur(10px)';
  ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
  roundRectPath(ctx, 18, 18, w - 36, h - 36, 14);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}

/**
 * 建立抽牌拉出達門檻時的金色微光邊框貼圖（緊貼卡牌外緣圓角，中央透明不遮蔽牌背圖案）
 */
export function createCardHighlightTexture() {
  const w = 280;
  const h = 460;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, w, h);

  const rx = 25.5;
  const ry = 30.0;
  const rw = w - rx * 2;
  const rh = h - ry * 2;
  const r = 19;

  // 外層溫暖金光暈
  ctx.save();
  ctx.filter = 'blur(12px)';
  ctx.strokeStyle = 'rgba(255, 210, 112, 0.95)';
  ctx.lineWidth = 16;
  roundRectPath(ctx, rx, ry, rw, rh, r);
  ctx.stroke();
  ctx.restore();

  // 中層柔亮金光邊
  ctx.save();
  ctx.filter = 'blur(4px)';
  ctx.strokeStyle = 'rgba(255, 232, 162, 0.96)';
  ctx.lineWidth = 7;
  roundRectPath(ctx, rx, ry, rw, rh, r);
  ctx.stroke();
  ctx.restore();

  // 內層銳利亮金邊線
  ctx.strokeStyle = '#fff6d4';
  ctx.lineWidth = 4.2;
  roundRectPath(ctx, rx, ry, rw, rh, r);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 建立圓角矩形 3D 塔羅牌幾何體（躺在 XZ 平面上，+Y 為朝上的牌背，側邊帶燙金 UV）
 */
export function createRoundedCardGeometry(width, length, thickness, cornerRadius = 0.065) {
  const hw = width / 2;
  const hl = length / 2;
  const r = Math.min(cornerRadius, hw * 0.4, hl * 0.4);
  const segsPerCorner = 5;

  // 逆時針建立 2D 圓角外框頂點 (x, z)
  const perimeter = [];
  const corners = [
    { cx: hw - r, cz: hl - r, start: 0 },
    { cx: -hw + r, cz: hl - r, start: Math.PI * 0.5 },
    { cx: -hw + r, cz: -hl + r, start: Math.PI },
    { cx: hw - r, cz: -hl + r, start: Math.PI * 1.5 }
  ];

  for (const c of corners) {
    for (let i = 0; i <= segsPerCorner; i++) {
      const a = c.start + (i / segsPerCorner) * (Math.PI * 0.5);
      perimeter.push({
        x: c.cx + Math.cos(a) * r,
        z: c.cz + Math.sin(a) * r
      });
    }
  }

  const n = perimeter.length;
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];

  const yTop = thickness / 2;
  const yBot = -thickness / 2;

  // 1. 頂面 (+Y 朝上 = 塔羅牌背)
  // 中心點 index 0
  positions.push(0, yTop, 0);
  normals.push(0, 1, 0);
  uvs.push(0.5, 0.5);

  for (let i = 0; i < n; i++) {
    const p = perimeter[i];
    positions.push(p.x, yTop, p.z);
    normals.push(0, 1, 0);
    uvs.push(p.x / width + 0.5, 0.5 - p.z / length);
  }

  for (let i = 0; i < n; i++) {
    const curr = 1 + i;
    const next = 1 + ((i + 1) % n);
    // 法線朝 +Y：在右手座標系 (X右, Y上, Z朝螢幕外) 中，(0 -> curr -> next) 需檢查外積方向
    // perimeter 從 (+x,+z) -> (-x,+z) -> (-x,-z) -> (+x,-z)
    // v1 = (+1,0,+1), v2 = (-1,0,+1) => v1 x v2 = (0, -2, 0)，因此頂面應為 (0, next, curr) 使法線朝 +Y！
    indices.push(0, next, curr);
  }

  // 2. 底面 (-Y 朝下 = 翻開後的塔羅牌正面！繞 Z 軸翻轉 180° 後 +x 變左、-x 變右，因此 u = 0.5 - p.x / width 確保圖案與文字正向不鏡像)
  const botCenterIdx = positions.length / 3;
  positions.push(0, yBot, 0);
  normals.push(0, -1, 0);
  uvs.push(0.5, 0.5);

  for (let i = 0; i < n; i++) {
    const p = perimeter[i];
    positions.push(p.x, yBot, p.z);
    normals.push(0, -1, 0);
    uvs.push(0.5 - p.x / width, 0.5 - p.z / length);
  }

  for (let i = 0; i < n; i++) {
    const curr = botCenterIdx + 1 + i;
    const next = botCenterIdx + 1 + ((i + 1) % n);
    indices.push(botCenterIdx, curr, next);
  }

  // 3. 燙金側邊 (Side Rim)：取樣牌背貼圖上方正中央的古典純金邊框區 (u=0.50, v=0.985)
  const sideStartIdx = positions.length / 3;
  for (let i = 0; i < n; i++) {
    const p1 = perimeter[i];
    const p2 = perimeter[(i + 1) % n];

    // 外推法線
    const dx = p2.x - p1.x;
    const dz = p2.z - p1.z;
    const len = Math.hypot(dx, dz) || 1;
    const nx = dz / len;
    const nz = -dx / len;

    const base = sideStartIdx + i * 4;
    positions.push(
      p1.x, yTop, p1.z,
      p2.x, yTop, p2.z,
      p2.x, yBot, p2.z,
      p1.x, yBot, p1.z
    );
    normals.push(
      nx, 0, nz,
      nx, 0, nz,
      nx, 0, nz,
      nx, 0, nz
    );
    uvs.push(
      0.495, 0.986,
      0.505, 0.986,
      0.505, 0.982,
      0.495, 0.982
    );

    indices.push(base, base + 1, base + 2);
    indices.push(base, base + 2, base + 3);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);

  // 定義多材質分組：0=牌背(+Y), 1=牌面(-Y), 2=燙金側邊（單一材質 InstancedMesh 亦完全相容）
  geo.addGroup(0, n * 3, 0);
  geo.addGroup(n * 3, n * 3, 1);
  geo.addGroup(n * 6, n * 6, 2);

  return geo;
}

/**
 * 建立暗場開牌時的柔和聚光燈光暈貼圖
 */
export function createSpotlightPoolTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const c = size / 2;

  const grad = ctx.createRadialGradient(c, c, 12, c, c, c);
  grad.addColorStop(0, 'rgba(255, 232, 175, 0.34)');
  grad.addColorStop(0.45, 'rgba(218, 172, 92, 0.14)');
  grad.addColorStop(0.78, 'rgba(120, 82, 42, 0.04)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * 建立 78 張牌號 (01~78) 與正逆位方向標記貼圖圖集 (10x8 Grid Atlas)
 * - 左上角：金色「01↑」（正位展開時露在扇形左緣）
 * - 右下角（倒置）：青色「01↓」（當牌被洗成 180° 逆位時，此角轉至扇形左緣並呈現正向的「01↓」）
 * - 中央：大字牌號與正位 ▲ 箭頭，方便洗牌中直接追蹤每張牌去向
 */
export function createDebugCardAtlas(maxCards = 78) {
  const cols = 10;
  const rows = 8;
  const cellW = 128;
  const cellH = 224;

  const canvas = document.createElement('canvas');
  canvas.width = cols * cellW;
  canvas.height = rows * cellH;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < maxCards; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const ox = col * cellW;
    const oy = row * cellH;
    const numStr = String(i + 1).padStart(2, '0');

    // 1. 左上角標記（正位時位於左上露出邊緣）：金色 01↑
    ctx.save();
    ctx.translate(ox + 6, oy + 8);
    ctx.fillStyle = 'rgba(10, 7, 18, 0.88)';
    ctx.strokeStyle = '#f5cf7b';
    ctx.lineWidth = 2;
    roundRectPath(ctx, 0, 0, 54, 28, 7);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffe5a3';
    ctx.font = 'bold 17px -apple-system, BlinkMacSystemFont, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${numStr}↑`, 27, 15);
    ctx.restore();

    // 2. 右下角標記（倒轉 180° 繪製；當卡牌逆位 180° 時，此角剛好轉到左上露出邊緣並正讀為青色 01↓！）
    ctx.save();
    ctx.translate(ox + cellW - 6, oy + cellH - 8);
    ctx.rotate(Math.PI);
    ctx.fillStyle = 'rgba(8, 16, 26, 0.90)';
    ctx.strokeStyle = '#6ad7ff';
    ctx.lineWidth = 2;
    roundRectPath(ctx, 0, 0, 54, 28, 7);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#9be6ff';
    ctx.font = 'bold 17px -apple-system, BlinkMacSystemFont, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${numStr}↓`, 27, 15);
    ctx.restore();

    // 3. 牌背中央圓章（搓牌過程中清晰追蹤牌號與朝向 ▲）
    const cx = ox + cellW * 0.5;
    const cy = oy + cellH * 0.5;
    ctx.save();
    ctx.fillStyle = 'rgba(12, 8, 22, 0.84)';
    ctx.strokeStyle = 'rgba(245, 207, 123, 0.85)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(cx, cy, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 正上方小箭頭 ▲
    ctx.fillStyle = '#ffd984';
    ctx.beginPath();
    ctx.moveTo(cx, cy - 26);
    ctx.lineTo(cx - 7, cy - 15);
    ctx.lineTo(cx + 7, cy - 15);
    ctx.closePath();
    ctx.fill();

    // 大字牌號
    ctx.fillStyle = '#fff5dc';
    ctx.font = 'bold 26px -apple-system, BlinkMacSystemFont, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(numStr, cx, cy + 5);
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return { tex, cols, rows };
}

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawStar(ctx, cx, cy, points, outerR, innerR) {
  ctx.beginPath();
  const total = points * 2;
  for (let i = 0; i < total; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = (i * Math.PI) / points - Math.PI / 2;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}
