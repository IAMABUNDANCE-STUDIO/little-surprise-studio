/* 收礼页“保存这张卡片”：把一份礼物（照片 + 文字 + 署名）合成一张图片
   - 电脑、安卓浏览器：直接下载
   - iPhone / iPad：弹出系统菜单，选“存储图像”进相册
   - 微信等 App 内置浏览器：不能直接下载，放大显示图片，请对方长按保存 */
(function(){
const W = 1080, PHOTO_H = 1350, FOOT_H = 190;      // 照片 4:5，和页面上的卡片一致
const K = W / 340;                                 // 页面卡片宽 340px，按同样比例放大
const SERIF = '"Noto Serif SC","Songti SC","STSong","Source Han Serif SC",serif';
const LATIN = '"Cormorant Garamond","Noto Serif SC",Georgia,serif';

const ua = navigator.userAgent;
const isIOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
const inApp = /MicroMessenger|QQ\/|Weibo|DingTalk|AliApp|FBAN|FBAV|Instagram|Line\/|; wv\)/i.test(ua);

function loadImage(src){
  return new Promise((ok, fail) => {
    const im = new Image();
    if (!/^(data|blob):/.test(src)) im.crossOrigin = 'anonymous';
    im.onload = () => ok(im);
    im.onerror = () => fail(new Error('图片打不开'));
    im.src = src;
  });
}
function toPlain(html){
  return new DOMParser().parseFromString(html.replace(/<br\s*\/?>/gi, '\n'), 'text/html').body.textContent;
}
// 网页字体按用到的字下载；网络慢或打不开时最多等 4 秒，改用手机自带的字体
function loadFonts(text, from){
  if (!document.fonts) return Promise.resolve();
  return Promise.race([
    Promise.all([document.fonts.load(`400 54px "Noto Serif SC"`, text + from),
                 document.fonts.load(`500 36px "Cormorant Garamond"`, 'Little Surprise Studio')]).catch(() => {}),
    new Promise(r => setTimeout(r, 4000))
  ]);
}
// 自动换行：中文逐字断，英文单词不拆开，标点不放在行首
const LATIN_CH = /^[A-Za-z0-9'’-]$/, NO_START = /^[，。！？、；：”’）》…,.!?;:)~～]$/;
function tokens(para){
  const chars = window.Intl && Intl.Segmenter                       // 组合表情算一个字
    ? Array.from(new Intl.Segmenter('zh', {granularity:'grapheme'}).segment(para), x => x.segment) : Array.from(para);
  const out = [];
  chars.forEach((c, i) => {
    const join = i && (NO_START.test(c) || (LATIN_CH.test(c) && LATIN_CH.test(chars[i - 1])));
    if (join) out[out.length - 1] += c; else out.push(c);
  });
  return out;
}
function wrap(ctx, text, max){
  const lines = [];
  text.split('\n').forEach(para => {
    let line = '';
    tokens(para).forEach(w => {
      if (ctx.measureText(line + w.trimEnd()).width <= max) { line += w; return; }
      if (line.trim()) lines.push(line.trim());
      line = w.trimStart();
      while (ctx.measureText(line).width > max) {      // 一个词就比整行还长
        const chars = Array.from(line); let n = chars.length - 1;
        while (n > 1 && ctx.measureText(chars.slice(0, n).join('')).width > max) n--;
        lines.push(chars.slice(0, n).join('')); line = chars.slice(n).join('');
      }
    });
    lines.push(line.trim());
  });
  return lines;
}
function spacing(ctx, px){ if ('letterSpacing' in ctx) ctx.letterSpacing = px + 'px'; }

async function draw(gift, from){
  const text = toPlain(gift.text).trim();
  const symbol = document.getElementById(gift.art);
  const artSvg = () => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 50" width="800" height="1000" style="--leaf:#fffaf2;--leaf2:#fffaf2;--trunk:#fffaf2;--petal:#fffaf2;--accent:rgba(255,250,242,.55);--white:rgba(255,255,255,.55)">`
    + Array.from(symbol.childNodes).map(n => new XMLSerializer().serializeToString(n)).join('') + '</svg>');
  const [im] = await Promise.all([loadImage(gift.photo || artSvg()), loadFonts(text, from)]);

  const cv = document.createElement('canvas'); cv.width = W; cv.height = PHOTO_H + FOOT_H;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#faf7f1'; ctx.fillRect(0, 0, cv.width, cv.height);

  // 底色 + 照片（铺满裁切）或小插画
  const colors = gift.bg.match(/#[0-9a-f]{6}/gi);
  const g = ctx.createLinearGradient(W * .4, 0, W * .6, PHOTO_H);
  g.addColorStop(0, colors[0]); g.addColorStop(1, colors[1]);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, PHOTO_H);
  if (gift.photo) {
    const s = Math.max(W / im.naturalWidth, PHOTO_H / im.naturalHeight);
    const w = W / s, h = PHOTO_H / s;
    ctx.drawImage(im, (im.naturalWidth - w) / 2, (im.naturalHeight - h) / 2, w, h, 0, 0, W, PHOTO_H);
  } else {
    const w = W * .4, h = w * 1.25;
    ctx.globalAlpha = .9; ctx.drawImage(im, (W - w) / 2, (PHOTO_H - h - W * .22) / 2, w, h); ctx.globalAlpha = 1;
  }

  // 文字：字太多时自动缩小，保证放得下
  if (text) {
    let size = 17 * K, lines;
    for (;;) {
      ctx.font = `400 ${size}px ${SERIF}`; spacing(ctx, size / 17);
      lines = wrap(ctx, text, W - 48 * K);
      if (lines.length * size * 1.9 <= PHOTO_H * .8 || size < 24) break;
      size *= .93;
    }
    const lh = size * 1.9, bottom = PHOTO_H - 26 * K, top = bottom - lines.length * lh;
    const shadeTop = Math.max(0, top - (gift.photo ? 80 : 60) * K);
    const sh = ctx.createLinearGradient(0, shadeTop, 0, PHOTO_H);
    sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, gift.photo ? 'rgba(0,0,0,.5)' : 'rgba(0,0,0,.22)');
    ctx.fillStyle = sh; ctx.fillRect(0, shadeTop, W, PHOTO_H - shadeTop);
    ctx.fillStyle = '#fffdf8'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,.25)'; ctx.shadowBlur = 8 * K; ctx.shadowOffsetY = K;
    lines.forEach((l, i) => ctx.fillText(l, W / 2, top + lh * (i + .5)));
    ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  }

  // 署名
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  let fs = 42; ctx.fillStyle = '#5f574c';
  do { ctx.font = `400 ${fs}px ${SERIF}`; spacing(ctx, 3); fs -= 2; } while (ctx.measureText(from).width > W - 160 && fs > 20);
  ctx.fillText(from, W / 2, PHOTO_H + 76);
  ctx.fillStyle = '#a89e8f'; ctx.font = `500 30px ${LATIN}`; spacing(ctx, 4);
  ctx.fillText('Little Surprise Studio', W / 2, PHOTO_H + 134);

  return new Promise((ok, fail) => cv.toBlob(b => b ? ok(b) : fail(new Error('合成失败')), 'image/jpeg', .92));
}

/* 微信里长按只认 data: 图片，不认 blob: */
function showForLongPress(blob){
  return new Promise((ok, fail) => {
    const r = new FileReader();
    r.onerror = () => fail(r.error);
    r.onload = () => {
      const box = document.createElement('div'); box.className = 'savebox';
      box.innerHTML = '<p>长按图片，保存到手机</p>'
        + '<svg class="down" viewBox="0 0 26 30" fill="none" stroke="#c8372d" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 3v23M4 17l9 9 9-9"/></svg>'
        + '<img alt="礼物卡片"><button class="btn">返回</button>';
      box.querySelector('img').src = r.result;
      box.querySelector('button').onclick = () => box.remove();
      document.body.appendChild(box);
      ok();
    };
    r.readAsDataURL(blob);
  });
}

const made = new Map();       // 每份礼物合成一次就够
function prepare(gift, from){
  if (!made.has(gift)) {
    const p = draw(gift, from);
    p.catch(() => made.delete(gift));     // 失败了下次可以重试
    made.set(gift, p);
  }
  return made.get(gift);
}
// 返回 true 表示图片已直接下载
async function save(gift, from, name){
  const blob = await prepare(gift, from);
  if (inApp) { await showForLongPress(blob); return false; }
  if (isIOS) {
    const file = new File([blob], name, {type:'image/jpeg'});
    if (navigator.canShare && navigator.canShare({files:[file]})) {
      try { await navigator.share({files:[file]}); return false; }
      catch (e) { if (e.name === 'AbortError') return false; }     // 对方自己关掉了菜单
    }
    await showForLongPress(blob); return false;
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  return true;
}
window.SaveCard = {prepare, save};
})();
