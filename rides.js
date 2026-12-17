/* 礼物小路的交通工具插画（收礼页和制作页共用） */
/* 小车插画：都画成朝左，往右开时自动翻转 */
window.RIDES = {
  sleigh:{name:"小鹿雪橇 · 圣诞限定", svg:`
    <g class="bob">
      <path d="M38 29 Q46 31 52 33" stroke="#8a6a50" stroke-width="1.2" fill="none"/>
      <g fill="#b08664">
        <ellipse cx="26" cy="30" rx="13" ry="7"/>
        <path d="M15 28 Q11 20 11 14 L17 13 Q18 21 20 26 Z"/>
        <ellipse cx="11" cy="12" rx="5.5" ry="4"/>
        <path d="M6 12 Q3 12 3 10 Q5 9 7 10 Z"/>
      </g>
      <g stroke="#b08664" stroke-width="2.4" stroke-linecap="round">
        <path d="M17 35 L15 46 M22 36 L22 46 M31 36 L32 46 M36 34 L38 45"/>
      </g>
      <g stroke="#8a6a50" stroke-width="1.3" fill="none" stroke-linecap="round">
        <path d="M12 8 Q13 3 17 1 M14 5 L17 4 M10 8 Q8 4 9 1 M9 4 L6 3"/>
      </g>
      <circle cx="8.5" cy="11" r=".9" fill="#3f3a33"/>
      <path d="M18 20 Q23 23 28 22" stroke="#c4876a" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M50 26 H82 Q90 26 90 34 V40 H52 Q48 40 48 36 Z" fill="#c4876a"/>
      <path d="M50 26 H82 Q90 26 90 30 H50 Z" fill="#d79c7f"/>
      <rect x="58" y="16" width="11" height="10" rx="1.5" fill="#9aab88"/>
      <rect x="70" y="19" width="9" height="7" rx="1.5" fill="#e6cf9f"/>
      <path d="M63.5 16 V26 M58 21 H69" stroke="#faf7f1" stroke-width="1.3"/>
      <path d="M46 47 H88 Q94 47 94 41" stroke="#6f5e4f" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M56 40 V47 M82 40 V47" stroke="#6f5e4f" stroke-width="1.6"/>
    </g>`},
  train:{name:"小火车", svg:`
    <g class="bob">
      <rect x="6" y="24" width="34" height="18" rx="6" fill="#c4876a"/>
      <rect x="12" y="13" width="7" height="12" rx="2" fill="#6f5e4f"/>
      <rect x="10" y="10" width="11" height="4" rx="2" fill="#6f5e4f"/>
      <rect x="34" y="14" width="18" height="28" rx="3" fill="#9aab88"/>
      <rect x="32" y="11" width="22" height="5" rx="2.5" fill="#6f5e4f"/>
      <rect x="38" y="19" width="10" height="8" rx="2" fill="#faf7f1"/>
      <circle cx="5" cy="31" r="2.5" fill="#efd7a1"/>
      <path d="M52 36 H60" stroke="#6f5e4f" stroke-width="2"/>
      <rect x="59" y="20" width="32" height="22" rx="4" fill="#e6cf9f"/>
      <rect x="64" y="25" width="9" height="8" rx="2" fill="#faf7f1"/><rect x="77" y="25" width="9" height="8" rx="2" fill="#faf7f1"/>
      <g fill="#4a4640"><circle cx="15" cy="45" r="5"/><circle cx="30" cy="45" r="5"/><circle cx="45" cy="45" r="5"/><circle cx="67" cy="45" r="5"/><circle cx="83" cy="45" r="5"/></g>
      <g fill="#faf7f1"><circle cx="15" cy="45" r="1.6"/><circle cx="30" cy="45" r="1.6"/><circle cx="45" cy="45" r="1.6"/><circle cx="67" cy="45" r="1.6"/><circle cx="83" cy="45" r="1.6"/></g>
      <g fill="#fff" opacity=".8"><circle cx="16" cy="5" r="3"/><circle cx="22" cy="1" r="2.2"/></g>
    </g>`},
  van:{name:"复古小车", svg:`
    <g class="bob">
      <path d="M44 4 L55 18 H33 Z" fill="#7d9183"/><path d="M44 9 L51 18 H37 Z" fill="#6a7d70"/>
      <path d="M16 20 H74 Q84 20 86 30 L88 40 H8 L10 30 Q12 20 16 20 Z" fill="#93a7b0"/>
      <path d="M8 36 H88 V40 Q88 44 84 44 H12 Q8 44 8 40 Z" fill="#faf7f1"/>
      <path d="M14 31 Q15 24 20 24 H34 V32 H14 Z" fill="#e8eef0"/>
      <rect x="38" y="24" width="16" height="8" rx="1.5" fill="#e8eef0"/><rect x="58" y="24" width="16" height="8" rx="1.5" fill="#e8eef0"/>
      <rect x="18" y="18" width="56" height="2.4" rx="1" fill="#6f5e4f"/>
      <circle cx="9.5" cy="34" r="2" fill="#efd7a1"/>
      <g fill="#4a4640"><circle cx="24" cy="45" r="6"/><circle cx="72" cy="45" r="6"/></g>
      <g fill="#d8d2c6"><circle cx="24" cy="45" r="2.2"/><circle cx="72" cy="45" r="2.2"/></g>
    </g>`},
  balloon:{name:"热气球", svg:`
    <g class="bob">
      <path d="M48 0 C30 0 26 16 32 26 C36 32 42 36 44 40 H52 C54 36 60 32 64 26 C70 16 66 0 48 0 Z" fill="#e6cf9f"/>
      <path d="M48 0 C42 4 40 20 44 40 H52 C56 20 54 4 48 0 Z" fill="#c4876a"/>
      <path d="M32 18 Q48 23 64 18" stroke="#faf7f1" stroke-width="1.4" fill="none" opacity=".8"/>
      <path d="M44 40 L43 47 M52 40 L53 47" stroke="#8a6a50" stroke-width="1"/>
      <rect x="41" y="47" width="14" height="8" rx="1.5" fill="#a68464"/>
    </g>`},
  bubble:{name:"爱心梦幻泡泡", svg:`
    <g class="bob">
      <circle cx="48" cy="22" r="21" fill="#fff" opacity=".35" stroke="#e8c4be" stroke-width="1"/>
      <path d="M48 36 C37 29 33 23 33 18 A7.5 7.5 0 0 1 48 14 A7.5 7.5 0 0 1 63 18 C63 23 59 29 48 36 Z" fill="#d69591"/>
      <path d="M38 17 A5 5 0 0 1 44 13" stroke="#fff" stroke-width="1.6" fill="none" opacity=".7" stroke-linecap="round"/>
      <path d="M36 12 A15 15 0 0 1 46 5" stroke="#fff" stroke-width="1.4" fill="none" opacity=".8" stroke-linecap="round"/>
      <path d="M48 43 V48" stroke="#a88a76" stroke-width="1"/>
      <rect x="42" y="47" width="12" height="8" rx="1.5" fill="#e6cf9f"/><path d="M48 47 V55" stroke="#faf7f1" stroke-width="1.4"/>
      <circle cx="20" cy="30" r="5" fill="#fff" opacity=".45" stroke="#e8c4be" stroke-width=".8"/>
      <circle cx="76" cy="12" r="3.5" fill="#fff" opacity=".45" stroke="#e8c4be" stroke-width=".8"/>
      <circle cx="80" cy="36" r="2.5" fill="#fff" opacity=".5" stroke="#e8c4be" stroke-width=".8"/>
    </g>`}
};
