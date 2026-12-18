// 分享出去的礼物链接 /g/专属码：给微信、iMessage 看的信封预览页（标题里写上送礼人的名字），人点开后马上跳到礼物页
const SUPABASE_URL = 'https://tqxddcpcpfvuufvcmyfq.supabase.co';
const SUPABASE_KEY = 'sb_publishable__nmS1lzYnkT_z6OpGGyG3Q_IZYtAC78';   // 公开 key，网页里本来就有
const SITE = 'https://little-surprise-studio.vercel.app';
const BGS = ['holiday', 'thanks', 'love', 'meadow', 'snow', 'sky', 'night'];
const esc = t => String(t || '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

async function getCard(slug){
  const ctl = new AbortController(); const timer = setTimeout(() => ctl.abort(), 2500);
  try {
    const r = await fetch(SUPABASE_URL + '/rest/v1/rpc/get_card', {
      method: 'POST', signal: ctl.signal,
      headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_slug: slug })
    });
    if (!r.ok) return null;
    const d = await r.json();
    return Array.isArray(d) ? d[0] || null : d;
  } catch (e) { return null; } finally { clearTimeout(timer); }
}

module.exports = async (req, res) => {
  const slug = String((req.query && req.query.slug) || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 40);
  const card = slug ? await getCard(slug) : null;
  const maker = card && card.maker_name ? String(card.maker_name).trim().slice(0, 40) : '';
  const to = card && card.recipient_name ? String(card.recipient_name).trim().slice(0, 40) : '';
  const bg = card && BGS.includes(card.background) ? card.background : 'holiday';
  const title = (maker || '有人') + '为你制作了一份专属于你的礼物';
  const desc = (to ? '给 ' + to + ' 的礼物，' : '') + '快来拆礼物吧！';
  const img = `${SITE}/og/envelope-${bg}.png`;
  const dest = slug ? '/card.html?c=' + encodeURIComponent(slug) : '/';

  // 直接在 /g/专属码 这个网址上显示礼物页（不跳转），这样不管微信、iMessage 怎么抓取或转发，标题都带送礼人名字
  let page = null;
  if (card) {
    try {
      const host = (req.headers && req.headers.host) || 'little-surprise-studio.vercel.app';
      const r = await fetch('https://' + host + '/card.html');
      if (r.ok) page = await r.text();
    } catch (e) {}
  }
  if (page && page.includes('<meta property="og:title"')) {
    const T = esc(title), D = esc(desc);
    page = page
      .replace('<head>', '<head>\n<base href="/">')
      .replace(/<title>[^<]*<\/title>/, `<title>${T}</title>`)
      .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${T}">`)
      .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${D}">\n<meta name="description" content="${D}">\n<meta property="og:url" content="${SITE}/g/${esc(slug)}">`)
      .replace(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${img}">`)
      .replace(/<meta name="twitter:image" content="[^"]*">/, `<meta name="twitter:image" content="${img}">`)
      .replace('src="/og/envelope-holiday.png"', `src="/og/envelope-${bg}.png"`);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=600');
    res.statusCode = 200;
    return res.end(page);
  }

  // 万一取不到礼物页：退回到“信封预览 + 跳转”的做法
  const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Little Surprise Studio">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}/g/${esc(slug)}">
<meta property="og:image" content="${img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${img}">
<style>body{margin:0;background:#f4efe6}</style>
<script>location.replace(${JSON.stringify(dest)});</script>
</head>
<body><img src="${img}" alt="" style="position:absolute;left:-9999px;width:400px;height:210px"></body>
</html>`;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=600');
  res.statusCode = 200;
  res.end(html);
};
