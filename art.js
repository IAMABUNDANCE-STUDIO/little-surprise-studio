/* 插画素材 + 每个主题的装饰（收礼页和制作页共用） */
(function(){
const SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <symbol id="d-pine" viewBox="0 0 40 50">
      <rect x="18" y="38" width="4" height="9" rx="1" fill="var(--trunk)"/>
      <path d="M20 4 L31 22 H25 L34 38 H6 L15 22 H9 Z" fill="var(--leaf2)"/>
    </symbol>
    <symbol id="d-pinesnow" viewBox="0 0 40 50">
      <rect x="18" y="38" width="4" height="9" rx="1" fill="var(--trunk)"/>
      <path d="M20 4 L31 22 H25 L34 38 H6 L15 22 H9 Z" fill="var(--leaf2)"/>
      <path d="M20 4 L25 12 Q20 14 15 12 Z M13 24 Q20 27 27 24 L25 22 H15 Z" fill="var(--white)" opacity=".95"/>
    </symbol>
    <symbol id="d-round" viewBox="0 0 40 50">
      <rect x="18.5" y="30" width="3" height="17" rx="1.5" fill="var(--trunk)"/>
      <circle cx="20" cy="20" r="14" fill="var(--leaf)"/>
      <circle cx="15" cy="16" r="5" fill="#fff" opacity=".12"/>
    </symbol>
    <symbol id="d-sprig" viewBox="0 0 40 50">
      <path d="M20 46 C20 32 21 20 26 8" stroke="var(--leaf2)" stroke-width="1.6" fill="none" stroke-linecap="round"/>
      <ellipse cx="15" cy="32" rx="6" ry="3" transform="rotate(-30 15 32)" fill="var(--leaf)"/>
      <ellipse cx="27" cy="26" rx="6" ry="3" transform="rotate(30 27 26)" fill="var(--leaf)"/>
      <ellipse cx="18" cy="19" rx="5" ry="2.6" transform="rotate(-35 18 19)" fill="var(--leaf)"/>
      <ellipse cx="28" cy="12" rx="4.5" ry="2.3" transform="rotate(25 28 12)" fill="var(--leaf)"/>
    </symbol>
    <symbol id="d-flower" viewBox="0 0 40 50">
      <path d="M20 47 V22" stroke="var(--leaf2)" stroke-width="1.6"/>
      <ellipse cx="15" cy="36" rx="5" ry="2.4" transform="rotate(30 15 36)" fill="var(--leaf)"/>
      <ellipse cx="25" cy="32" rx="5" ry="2.4" transform="rotate(-30 25 32)" fill="var(--leaf)"/>
      <g fill="var(--petal)"><circle cx="20" cy="11" r="5"/><circle cx="27.5" cy="16.5" r="5"/><circle cx="25" cy="25" r="5"/><circle cx="15" cy="25" r="5"/><circle cx="12.5" cy="16.5" r="5"/></g>
      <circle cx="20" cy="18.5" r="3.6" fill="var(--accent)"/>
    </symbol>
    <symbol id="d-flake" viewBox="0 0 40 50">
      <g stroke="var(--soft)" stroke-width="1.3" stroke-linecap="round" opacity=".7" fill="none">
        <path d="M20 11 V39 M8 18 L32 32 M8 32 L32 18"/>
        <path d="M17 14 L20 17 L23 14 M17 36 L20 33 L23 36"/>
      </g>
    </symbol>
    <symbol id="d-mount" viewBox="0 0 60 36">
      <path d="M2 34 L24 6 L36 20 L42 13 L58 34 Z" fill="var(--hill2)"/>
      <path d="M24 6 L30 14 L27 16 L24 13 L20 16 L18 14 Z" fill="var(--white)"/>
    </symbol>
    <symbol id="d-snowman" viewBox="0 0 40 50">
      <circle cx="20" cy="36" r="11" fill="var(--white)" stroke="var(--roadEdge)"/>
      <circle cx="20" cy="18" r="8" fill="var(--white)" stroke="var(--roadEdge)"/>
      <path d="M13 23 Q20 28 27 23 L28 26 Q20 31 12 26 Z" fill="var(--accent)"/>
      <circle cx="17" cy="16" r="1" fill="#4a4640"/><circle cx="23" cy="16" r="1" fill="#4a4640"/>
      <path d="M20 18 L25 19 L20 20 Z" fill="#d9915f"/>
    </symbol>
    <symbol id="d-cloud" viewBox="0 0 60 36">
      <path d="M12 30 H50 A9 9 0 0 0 46 13 A12 12 0 0 0 24 12 A9 9 0 0 0 12 30 Z" fill="#fffdf9" opacity=".9"/>
    </symbol>
    <symbol id="d-bird" viewBox="0 0 40 50">
      <path d="M4 26 Q11 18 19 25 Q27 18 35 26" stroke="var(--soft)" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    </symbol>
    <symbol id="d-star" viewBox="0 0 40 50">
      <path d="M20 11 L22.5 22.5 L34 25 L22.5 27.5 L20 39 L17.5 27.5 L6 25 L17.5 22.5 Z" fill="var(--accent)" opacity=".85"/>
    </symbol>
    <symbol id="d-moon" viewBox="0 0 40 50">
      <path d="M26 11 A15 15 0 1 0 34 33 A12 12 0 0 1 26 11 Z" fill="var(--petal)"/>
    </symbol>
    <symbol id="d-house" viewBox="0 0 40 50">
      <path d="M6 28 L20 16 L34 28 V46 H6 Z" fill="var(--leaf2)"/>
      <path d="M3 29 L20 14 L37 29" stroke="var(--trunk)" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <rect x="15" y="31" width="10" height="8" rx="1" fill="var(--accent)"/>
    </symbol>
    <symbol id="d-ornament" viewBox="0 0 40 50">
      <path d="M20 0 V14" stroke="var(--soft)" stroke-width="1" opacity=".6"/>
      <rect x="16.5" y="13" width="7" height="5" rx="1.2" fill="var(--gold)"/>
      <circle cx="20" cy="30" r="12" fill="var(--accent)"/>
      <path d="M8.5 27 Q20 32 31.5 27" stroke="var(--petal)" stroke-width="1.4" fill="none" opacity=".8"/>
      <circle cx="15" cy="25" r="3" fill="#fff" opacity=".3"/>
    </symbol>
    <symbol id="d-ornament2" viewBox="0 0 40 50">
      <path d="M20 0 V16" stroke="var(--soft)" stroke-width="1" opacity=".6"/>
      <rect x="17" y="15" width="6" height="4" rx="1" fill="var(--gold)"/>
      <circle cx="20" cy="29" r="10" fill="var(--gold)"/>
      <circle cx="16" cy="25" r="2.5" fill="#fff" opacity=".35"/>
    </symbol>
    <symbol id="d-giftbox" viewBox="0 0 40 50">
      <rect x="8" y="26" width="24" height="18" rx="2" fill="var(--leaf)"/>
      <rect x="6" y="21" width="28" height="7" rx="2" fill="var(--leaf2)"/>
      <rect x="18" y="21" width="4" height="23" fill="var(--accent)"/>
      <path d="M20 21 Q12 12 15 18 Q16 21 20 21 Q28 12 25 18 Q24 21 20 21" stroke="var(--accent)" stroke-width="2" fill="none"/>
    </symbol>
    <symbol id="d-candle" viewBox="0 0 40 50">
      <ellipse cx="20" cy="12" rx="9" ry="9" fill="var(--petal)" opacity=".45"/>
      <path d="M20 6 Q23 11 20 15 Q17 11 20 6 Z" fill="var(--gold)"/>
      <rect x="15" y="16" width="10" height="26" rx="2" fill="var(--white)" stroke="var(--roadEdge)"/>
      <ellipse cx="20" cy="44" rx="11" ry="3" fill="var(--leaf2)" opacity=".5"/>
    </symbol>
    <symbol id="d-heart" viewBox="0 0 40 50">
      <path d="M20 40 C8 31 5 24 5 19 A7.5 7.5 0 0 1 20 15 A7.5 7.5 0 0 1 35 19 C35 24 32 31 20 40 Z" fill="var(--accent)" opacity=".85"/>
      <circle cx="13" cy="19" r="2.5" fill="#fff" opacity=".35"/>
    </symbol>
    <symbol id="d-heart-s" viewBox="0 0 40 50">
      <path d="M20 34 C13 29 11 25 11 22 A4.5 4.5 0 0 1 20 20 A4.5 4.5 0 0 1 29 22 C29 25 27 29 20 34 Z" fill="var(--petal)" stroke="var(--accent)" stroke-width="1"/>
    </symbol>
    <symbol id="d-leaf" viewBox="0 0 40 50">
      <path d="M20 44 V30" stroke="var(--trunk)" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M20 6 L23 15 L31 11 L28 20 L36 22 L28 27 L31 32 L22 30 L20 34 L18 30 L9 32 L12 27 L4 22 L12 20 L9 11 L17 15 Z" fill="var(--leaf)"/>
      <path d="M20 10 V32 M20 22 L29 15 M20 22 L11 15" stroke="var(--leaf2)" stroke-width=".9" opacity=".6"/>
    </symbol>
    <symbol id="d-wheat" viewBox="0 0 40 50">
      <path d="M20 47 V12" stroke="var(--leaf2)" stroke-width="1.4"/>
      <g fill="var(--accent)">
        <ellipse cx="17" cy="16" rx="2.4" ry="4.5" transform="rotate(-25 17 16)"/><ellipse cx="23" cy="16" rx="2.4" ry="4.5" transform="rotate(25 23 16)"/>
        <ellipse cx="17" cy="24" rx="2.4" ry="4.5" transform="rotate(-25 17 24)"/><ellipse cx="23" cy="24" rx="2.4" ry="4.5" transform="rotate(25 23 24)"/>
        <ellipse cx="17" cy="32" rx="2.4" ry="4.5" transform="rotate(-25 17 32)"/><ellipse cx="23" cy="32" rx="2.4" ry="4.5" transform="rotate(25 23 32)"/>
        <ellipse cx="20" cy="9" rx="2.2" ry="4.2"/>
      </g>
    </symbol>
  
    <symbol id="d-wreath" viewBox="0 0 40 50">
      <circle cx="20" cy="24" r="12" fill="none" stroke="var(--leaf2)" stroke-width="7"/>
      <g fill="var(--leaf)"><ellipse cx="9" cy="20" rx="4" ry="2" transform="rotate(-60 9 20)"/><ellipse cx="13" cy="13" rx="4" ry="2" transform="rotate(-30 13 13)"/><ellipse cx="22" cy="11" rx="4" ry="2" transform="rotate(10 22 11)"/><ellipse cx="30" cy="16" rx="4" ry="2" transform="rotate(50 30 16)"/><ellipse cx="32" cy="26" rx="4" ry="2" transform="rotate(90 32 26)"/><ellipse cx="9" cy="30" rx="4" ry="2" transform="rotate(-110 9 30)"/></g>
      <g fill="var(--accent)"><circle cx="11" cy="17" r="1.8"/><circle cx="27" cy="12" r="1.8"/><circle cx="31" cy="21" r="1.8"/><circle cx="10" cy="27" r="1.8"/></g>
      <path d="M20 36 L13 42 L15 34 Z M20 36 L27 42 L25 34 Z" fill="var(--accent)"/><circle cx="20" cy="35.5" r="2.5" fill="var(--accent)"/>
    </symbol>
    <symbol id="d-cane" viewBox="0 0 40 50">
      <path d="M24 46 V16 A6 6 0 0 0 12 16" fill="none" stroke="#fffaf2" stroke-width="5" stroke-linecap="round"/>
      <path d="M24 46 V16 A6 6 0 0 0 12 16" fill="none" stroke="var(--accent)" stroke-width="5" stroke-linecap="round" stroke-dasharray="3 4"/>
    </symbol>
    <symbol id="d-stocking" viewBox="0 0 40 50">
      <path d="M14 10 H27 V30 Q27 40 18 41 L11 41 Q6 41 6 36 Q6 32 11 31 L14 30 Z" fill="var(--accent)"/>
      <rect x="12" y="7" width="17" height="7" rx="2" fill="#fffaf2"/>
      <circle cx="21" cy="24" r="1.6" fill="var(--gold)"/>
    </symbol>
    <symbol id="d-lights" viewBox="0 0 60 36">
      <path d="M2 8 Q30 26 58 8" fill="none" stroke="var(--leaf2)" stroke-width="1.2"/>
      <g><ellipse cx="10" cy="15" rx="2.6" ry="4" fill="var(--gold)"/><ellipse cx="22" cy="20" rx="2.6" ry="4" fill="var(--accent)"/><ellipse cx="34" cy="20.5" rx="2.6" ry="4" fill="var(--gold)"/><ellipse cx="46" cy="16" rx="2.6" ry="4" fill="var(--accent)"/></g>
    </symbol>
    <symbol id="d-pumpkin" viewBox="0 0 40 50">
      <path d="M20 22 Q21 16 25 14" stroke="var(--leaf2)" stroke-width="2" fill="none" stroke-linecap="round"/>
      <ellipse cx="13" cy="33" rx="8" ry="10" fill="var(--accent)"/><ellipse cx="27" cy="33" rx="8" ry="10" fill="var(--accent)"/>
      <ellipse cx="20" cy="33" rx="7" ry="11" fill="var(--leaf)"/>
      <path d="M20 23 V43" stroke="var(--leaf2)" stroke-width="1" opacity=".5"/>
    </symbol>
    <symbol id="d-acorn" viewBox="0 0 40 50">
      <path d="M12 26 Q12 42 20 44 Q28 42 28 26 Z" fill="var(--accent)"/>
      <path d="M10 26 Q10 18 20 18 Q30 18 30 26 Z" fill="var(--trunk)"/>
      <path d="M20 18 V13" stroke="var(--trunk)" stroke-width="2" stroke-linecap="round"/>
    </symbol>
    <symbol id="d-mug" viewBox="0 0 40 50">
      <path d="M16 12 Q13 9 16 6 M22 12 Q19 9 22 6" stroke="var(--soft)" stroke-width="1.3" fill="none" opacity=".6" stroke-linecap="round"/>
      <rect x="9" y="17" width="19" height="22" rx="3" fill="var(--leaf)"/>
      <path d="M28 22 H31 Q34 22 34 27 Q34 32 31 32 H28" fill="none" stroke="var(--leaf)" stroke-width="2.5"/>
      <path d="M14 27 C14 25 18 25 18 27 C18 25 22 25 22 27 C22 30 18 32 18 33 C18 32 14 30 14 27 Z" fill="#fffaf2" opacity=".85"/>
    </symbol>
    <symbol id="d-rose" viewBox="0 0 40 50">
      <path d="M20 47 V26" stroke="var(--leaf2)" stroke-width="1.6"/>
      <ellipse cx="14" cy="38" rx="5" ry="2.4" transform="rotate(30 14 38)" fill="var(--leaf)"/>
      <circle cx="20" cy="18" r="9" fill="var(--accent)"/>
      <path d="M20 12 Q25 14 23 19 Q20 23 16 19 Q15 15 20 15 Q22 16 21 18" fill="none" stroke="#fff" stroke-width="1.2" opacity=".55"/>
    </symbol>
    <symbol id="d-letter" viewBox="0 0 40 50">
      <rect x="5" y="16" width="30" height="20" rx="2" fill="#fffaf2" stroke="var(--roadEdge)"/>
      <path d="M5.5 17 L20 28 L34.5 17" fill="none" stroke="var(--roadEdge)" stroke-width="1.2"/>
      <path d="M20 31 C14 27 14 23 17 23 Q19 23 20 25 Q21 23 23 23 C26 23 26 27 20 31 Z" fill="var(--accent)"/>
    </symbol>
    <symbol id="d-hballoon" viewBox="0 0 40 50">
      <path d="M20 30 Q17 38 21 46" stroke="var(--soft)" stroke-width="1" fill="none"/>
      <path d="M20 30 C8 22 6 15 6 11 A7 7 0 0 1 20 8 A7 7 0 0 1 34 11 C34 15 32 22 20 30 Z" fill="var(--accent)"/>
      <circle cx="12" cy="12" r="2.2" fill="#fff" opacity=".4"/>
    </symbol>
    <symbol id="d-butterfly" viewBox="0 0 40 50">
      <ellipse cx="13" cy="20" rx="7" ry="8" fill="var(--accent)" transform="rotate(-20 13 20)"/><ellipse cx="27" cy="20" rx="7" ry="8" fill="var(--accent)" transform="rotate(20 27 20)"/>
      <ellipse cx="14" cy="31" rx="5" ry="5.5" fill="var(--petal)"/><ellipse cx="26" cy="31" rx="5" ry="5.5" fill="var(--petal)"/>
      <rect x="19" y="16" width="2" height="20" rx="1" fill="var(--trunk)"/>
      <path d="M20 16 Q17 10 15 9 M20 16 Q23 10 25 9" stroke="var(--trunk)" stroke-width="1" fill="none"/>
    </symbol>
    <symbol id="d-mushroom" viewBox="0 0 40 50">
      <rect x="16" y="28" width="8" height="16" rx="3" fill="#fffaf2" stroke="var(--roadEdge)"/>
      <path d="M6 30 Q6 14 20 14 Q34 14 34 30 Z" fill="var(--accent)"/>
      <g fill="#fffaf2"><circle cx="14" cy="22" r="2"/><circle cx="23" cy="19" r="1.6"/><circle cx="27" cy="25" r="1.8"/></g>
    </symbol>
    <symbol id="d-tulip" viewBox="0 0 40 50">
      <path d="M20 47 V24" stroke="var(--leaf2)" stroke-width="1.8"/>
      <path d="M20 40 Q12 34 12 26 Q18 30 20 36" fill="var(--leaf)"/>
      <path d="M13 12 L16 18 L20 10 L24 18 L27 12 Q29 24 20 25 Q11 24 13 12 Z" fill="var(--petal)" stroke="var(--accent)" stroke-width=".8"/>
    </symbol>
    <symbol id="d-sun" viewBox="0 0 40 50">
      <g stroke="var(--gold)" stroke-width="2" stroke-linecap="round" opacity=".8"><path d="M20 6 V10 M20 38 V42 M2 24 H6 M34 24 H38 M7 11 L10 14 M30 34 L33 37 M7 37 L10 34 M30 14 L33 11"/></g>
      <circle cx="20" cy="24" r="10" fill="var(--gold)"/>
    </symbol>
    <symbol id="d-kite" viewBox="0 0 40 50">
      <path d="M20 4 L31 17 L20 32 L9 17 Z" fill="var(--accent)"/><path d="M20 4 V32 M9 17 H31" stroke="#fffaf2" stroke-width="1" opacity=".7"/>
      <path d="M20 32 Q16 38 21 42 Q25 46 20 49" stroke="var(--soft)" stroke-width="1" fill="none"/>
      <path d="M17 39 L21 37 M19 45 L23 44" stroke="var(--gold)" stroke-width="2" stroke-linecap="round"/>
    </symbol>
    <symbol id="d-lantern" viewBox="0 0 40 50">
      <path d="M20 2 V10" stroke="var(--soft)" stroke-width="1"/>
      <circle cx="20" cy="26" r="15" fill="var(--gold)" opacity=".18"/>
      <rect x="14" y="10" width="12" height="4" rx="1" fill="var(--trunk)"/>
      <rect x="12" y="14" width="16" height="20" rx="4" fill="var(--gold)"/>
      <rect x="14" y="34" width="12" height="3" rx="1" fill="var(--trunk)"/>
      <path d="M16 18 V30 M20 18 V30 M24 18 V30" stroke="#fff" stroke-width=".8" opacity=".5"/>
    </symbol>
    <symbol id="d-shoot" viewBox="0 0 60 36">
      <path d="M4 32 L44 10" stroke="var(--gold)" stroke-width="1.6" stroke-linecap="round" opacity=".5"/>
      <path d="M46 4 L48 9 L53 10 L48 11.5 L46 17 L44 11.5 L39 10 L44 9 Z" fill="var(--gold)"/>
    </symbol>
    <symbol id="d-dot" viewBox="0 0 10 10"><circle cx="5" cy="5" r="4" fill="currentColor"/></symbol>
</defs></svg>`;
document.body.insertAdjacentHTML('afterbegin', SPRITE);

const WIDE = {'d-mount':1, 'd-cloud':1, 'd-lights':1, 'd-shoot':1};

/* 每个主题：路边装饰、顶部挂饰、飘动的氛围 */
const ART = {
  holiday:{ deco:['d-pinesnow','d-wreath','d-giftbox','d-ornament','d-cane','d-pine','d-stocking','d-candle','d-ornament2','d-lights','d-pinesnow','d-snowman','d-star'],
            hang:{items:['d-ornament','d-ornament2','d-star','d-ornament','d-ornament2'], needles:true, lights:true},
            amb:{kind:'fall', items:['d-dot'], color:'#ffffff', n:34, size:[3,7], shadow:true} },
  thanks: { deco:['d-leaf','d-pumpkin','d-wheat','d-acorn','d-mug','d-leaf','d-candle','d-round','d-wheat','d-pumpkin','d-sprig','d-acorn'],
            hang:{items:['d-leaf','d-acorn','d-leaf','d-wheat','d-leaf'], lights:true},
            amb:{kind:'fall', items:['d-leaf'], n:14, size:[14,22], spin:true} },
  love:   { deco:['d-heart','d-rose','d-letter','d-hballoon','d-heart-s','d-flower','d-rose','d-heart','d-tulip','d-heart-s','d-cloud','d-letter'],
            hang:{items:['d-heart','d-heart-s','d-heart','d-heart-s','d-heart']},
            amb:{kind:'rise', items:['d-heart','d-heart-s'], n:16, size:[12,22]} },
  meadow: { deco:['d-round','d-butterfly','d-flower','d-mushroom','d-tulip','d-pine','d-sprig','d-flower','d-butterfly','d-round','d-tulip','d-mushroom'],
            hang:{items:['d-flower','d-sprig','d-flower','d-sprig','d-flower']},
            amb:{kind:'drift', items:['d-butterfly'], n:7, size:[16,22]} },
  snow:   { deco:['d-pinesnow','d-snowman','d-mount','d-flake','d-pinesnow','d-house','d-flake','d-mount','d-pinesnow','d-snowman','d-flake'],
            hang:{items:['d-flake','d-flake','d-flake','d-flake','d-flake']},
            amb:{kind:'fall', items:['d-flake'], n:22, size:[10,20], spin:true} },
  sky:    { deco:['d-cloud','d-kite','d-bird','d-sun','d-cloud','d-flower','d-bird','d-cloud','d-kite','d-sprig','d-cloud'],
            hang:{items:['d-kite','d-bird','d-kite','d-bird','d-kite'], flags:true},
            amb:{kind:'side', items:['d-cloud'], n:6, size:[50,80]} },
  night:  { deco:['d-star','d-moon','d-lantern','d-house','d-pine','d-shoot','d-star','d-lantern','d-star','d-pine','d-moon','d-star'],
            hang:{items:['d-star','d-moon','d-star','d-lantern','d-star'], lights:true},
            amb:{kind:'twinkle', items:['d-star'], n:26, size:[8,16]} }
};

const NS = 'http://www.w3.org/2000/svg';
const rnd = (a, b) => a + Math.random() * (b - a);
function useSvg(id){
  const wide = WIDE[id];
  return `<svg viewBox="${id === 'd-dot' ? '0 0 10 10' : wide ? '0 0 60 36' : '0 0 40 50'}" style="width:100%;height:100%;display:block;overflow:visible"><use href="#${id}"/></svg>`;
}

/* 顶部挂饰：一条垂下来的绳子，挂着这个主题的小东西 */
function garland(svg, theme){
  const cfg = ART[theme].hang;
  svg.setAttribute('viewBox', '0 0 400 110');
  svg.innerHTML = '';
  const add = (tag, a, parent = svg) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); parent.appendChild(e); return e; };
  const y = x => 12 + 30 * Math.sin(Math.PI * x / 400);
  add('path', {d:'M-10 8 Q200 80 410 8', fill:'none', style:'stroke:var(--trunk)', 'stroke-width':1.1, opacity:.55});
  if (cfg.needles) {
    for (let x = -6; x <= 406; x += 7) for (let k = 0; k < 3; k++) {
      const a = (Math.random() - .5) * 1.8 + (k - 1) * 1.1, len = 8 + Math.random() * 7, yy = y(x) + (Math.random() - .5) * 5;
      add('path', {d:`M${x} ${yy} l${Math.cos(a + Math.PI/2) * len} ${Math.sin(a + Math.PI/2) * len * .6 - 3}`,
                   style:`stroke:${['var(--leaf2)','var(--leaf)'][(x + k) % 2]}`, 'stroke-width':2.2, 'stroke-linecap':'round'});
    }
  }
  if (cfg.flags) {
    for (let x = 14; x < 400; x += 30){
      const c = ['var(--accent)','var(--gold)','var(--petal)','var(--leaf)'][Math.floor(x / 30) % 4];
      add('path', {d:`M${x} ${y(x)} L${x + 22} ${y(x + 22)} L${x + 11} ${y(x + 11) + 16} Z`, style:`fill:${c}`, opacity:.85});
    }
  }
  const xs = [40, 118, 200, 282, 360];
  xs.forEach((x, i) => {
    const id = cfg.items[i % cfg.items.length], drop = 8 + (i % 2) * 14, top = y(x) + 1, s = 26 + (i === 2 ? 6 : 0);
    const g = add('g', {class:'hang', style:`animation-delay:${-i * .8}s`});
    add('path', {d:`M${x} ${top} V${top + drop}`, style:'stroke:var(--trunk)', 'stroke-width':.8, opacity:.7}, g);
    const u = add('svg', {x:x - s / 2, y:top + drop - 2, width:s, height:s * 1.25, viewBox: WIDE[id] ? '0 0 60 36' : '0 0 40 50', overflow:'visible'}, g);
    add('use', {href:'#' + id}, u);
  });
  if (cfg.lights) {
    for (let x = 12; x < 400; x += 22){
      add('circle', {cx:x, cy:y(x) + 5, r:2.4, class:'bulb', style:`fill:var(--gold);animation-delay:${-(x % 5) * .5}s;filter:drop-shadow(0 0 3px var(--gold))`});
    }
  }
}

/* 飘动的氛围：雪、落叶、爱心、蝴蝶、云、星星 */
function ambient(box, theme){
  box.innerHTML = '';
  const a = ART[theme].amb;
  for (let i = 0; i < a.n; i++){
    const e = document.createElement('span'); e.className = 'amb amb-' + a.kind;
    const id = a.items[i % a.items.length], sz = rnd(a.size[0], a.size[1]);
    e.style.width = sz + 'px'; e.style.height = (WIDE[id] ? sz * .6 : id === 'd-dot' ? sz : sz * 1.25) + 'px';
    e.style.left = rnd(-5, 100) + '%';
    if (a.kind === 'twinkle' || a.kind === 'drift') e.style.top = rnd(2, 95) + '%';
    if (a.kind === 'side') e.style.top = rnd(2, 70) + '%';
    const dur = a.kind === 'side' ? rnd(40, 70) : a.kind === 'twinkle' ? rnd(2.5, 5) : a.kind === 'drift' ? rnd(9, 15) : rnd(9, 18);
    e.style.animationDuration = dur + 's';
    e.style.animationDelay = -rnd(0, dur) + 's';
    if (a.color) e.style.color = a.color;
    if (a.shadow) e.style.filter = 'drop-shadow(0 0 1.5px rgba(110,100,80,.45))';
    e.innerHTML = `<i style="animation-duration:${rnd(3, 6)}s${a.spin ? ';--spin:1' : ''}">${useSvg(id)}</i>`;
    if (a.spin) e.firstChild.classList.add('spin');
    box.appendChild(e);
  }
}

window.ART = ART; window.ART_WIDE = WIDE; window.drawGarland = garland; window.drawAmbient = ambient; window.artUse = useSvg;
})();
