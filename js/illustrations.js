/* =========================================================
   Học Cùng Mây — Bộ minh họa SVG tự vẽ (100% nội bộ, sắc nét)
   64 từ vựng cốt lõi + 6 cảnh phụ + Mascot Bé Mây + 12 Stickers
   ========================================================= */

window.HCM = window.HCM || {};

(function () {
  function wrap(inner, bg) {
    const bgEl = bg ? `<rect width="160" height="160" rx="22" fill="${bg}"/>` : '';
    return `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">${bgEl}${inner}</svg>`;
  }

  const ILLUSTRATIONS = {
    // ===================== UNIT 1 =====================
    ball: wrap(`
      <ellipse cx="80" cy="138" rx="40" ry="8" fill="#cbd5e1" opacity="0.6"/>
      <circle cx="80" cy="78" r="54" fill="#ffffff" stroke="#1e293b" stroke-width="5"/>
      <polygon points="80,48 103,64 94,91 66,91 57,64" fill="#1e293b"/>
      <path d="M80,48 L80,24 M103,64 L126,56 M94,91 L108,116 M66,91 L52,116 M57,64 L34,56" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
      <path d="M64,27 L80,24 L96,27 L90,34 L70,34 Z" fill="#1e293b"/>
      <path d="M126,42 L132,57 L124,70 L118,62 L120,48 Z" fill="#1e293b"/>
      <path d="M34,42 L28,57 L36,70 L42,62 L40,48 Z" fill="#1e293b"/>
      <path d="M40,114 L52,116 L60,129 L46,125 Z" fill="#1e293b"/>
      <path d="M120,114 L108,116 L100,129 L114,125 Z" fill="#1e293b"/>
      <ellipse cx="62" cy="46" rx="11" ry="6" fill="#ffffff" opacity="0.45" transform="rotate(-25 62 46)"/>
    `, '#f0f9ff'),

    bike: wrap(`
      <ellipse cx="80" cy="136" rx="56" ry="7" fill="#bae6fd" opacity="0.7"/>
      <!-- Wheels -->
      <circle cx="40" cy="104" r="26" fill="#e0f2fe" stroke="#1e293b" stroke-width="6"/>
      <circle cx="40" cy="104" r="5" fill="#f59e0b"/>
      <circle cx="120" cy="104" r="26" fill="#e0f2fe" stroke="#1e293b" stroke-width="6"/>
      <circle cx="120" cy="104" r="5" fill="#f59e0b"/>
      <g stroke="#64748b" stroke-width="1.8" opacity="0.7">
        <line x1="40" y1="80" x2="40" y2="128"/><line x1="16" y1="104" x2="64" y2="104"/>
        <line x1="120" y1="80" x2="120" y2="128"/><line x1="96" y1="104" x2="144" y2="104"/>
      </g>
      <!-- Frame -->
      <path d="M40,104 L68,66 L108,66 L120,104 M68,66 L76,104 L40,104 M76,104 L108,66" fill="none" stroke="#ef4444" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Seat -->
      <line x1="68" y1="66" x2="62" y2="52" stroke="#334155" stroke-width="5" stroke-linecap="round"/>
      <rect x="49" y="47" width="26" height="9" rx="4.5" fill="#334155"/>
      <!-- Handlebar -->
      <line x1="108" y1="66" x2="102" y2="44" stroke="#334155" stroke-width="5" stroke-linecap="round"/>
      <path d="M95,44 Q108,42 117,48" fill="none" stroke="#0284c7" stroke-width="6" stroke-linecap="round"/>
      <!-- Pedal -->
      <circle cx="76" cy="104" r="7" fill="#fbbf24" stroke="#334155" stroke-width="3"/>
      <!-- Basket -->
      <rect x="112" y="54" width="20" height="16" rx="4" fill="#fbbf24" stroke="#b45309" stroke-width="2.5"/>
    `, '#ecfeff'),

    book: wrap(`
      <ellipse cx="80" cy="136" rx="54" ry="8" fill="#cbd5e1" opacity="0.6"/>
      <!-- Cover -->
      <path d="M18,46 Q48,38 80,50 Q112,38 142,46 L142,120 Q112,110 80,124 Q48,110 18,120 Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="4" stroke-linejoin="round"/>
      <!-- Left page -->
      <path d="M24,42 Q52,35 78,48 L78,116 Q52,104 24,112 Z" fill="#fffdf7" stroke="#93c5fd" stroke-width="2.5"/>
      <!-- Right page -->
      <path d="M136,42 Q108,35 82,48 L82,116 Q108,104 136,112 Z" fill="#ffffff" stroke="#93c5fd" stroke-width="2.5"/>
      <!-- Spine -->
      <line x1="80" y1="48" x2="80" y2="122" stroke="#1e40af" stroke-width="4"/>
      <!-- Text lines left -->
      <g stroke="#64748b" stroke-width="3.5" stroke-linecap="round">
        <line x1="34" y1="60" x2="68" y2="62"/>
        <line x1="34" y1="73" x2="68" y2="75"/>
        <line x1="34" y1="86" x2="62" y2="88"/>
        <line x1="34" y1="99" x2="54" y2="100"/>
      </g>
      <!-- Picture & lines right -->
      <rect x="92" y="57" width="32" height="22" rx="4" fill="#fde68a" stroke="#f59e0b" stroke-width="2"/>
      <circle cx="101" cy="66" r="4" fill="#f97316"/>
      <path d="M94,77 L105,68 L113,75 L118,70 L123,77 Z" fill="#22c55e"/>
      <line x1="92" y1="89" x2="124" y2="87" stroke="#64748b" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="92" y1="100" x2="116" y2="98" stroke="#64748b" stroke-width="3.5" stroke-linecap="round"/>
    `, '#eff6ff'),

    bill: wrap(`
      <ellipse cx="80" cy="144" rx="34" ry="7" fill="#cbd5e1" opacity="0.5"/>
      <!-- Shirt body -->
      <path d="M46,142 L50,104 Q80,96 110,104 L114,142 Z" fill="#3b82f6" stroke="#1e3a8a" stroke-width="3.5"/>
      <path d="M65,102 L80,115 L95,102" fill="#facc15" stroke="#1e3a8a" stroke-width="2.5"/>
      <!-- Waving arm -->
      <path d="M108,108 L128,84" stroke="#3b82f6" stroke-width="14" stroke-linecap="round"/>
      <circle cx="130" cy="79" r="10" fill="#fde2c4" stroke="#c2855c" stroke-width="2.5"/>
      <!-- Neck -->
      <rect x="72" y="88" width="16" height="16" rx="5" fill="#fde2c4"/>
      <!-- Ears -->
      <circle cx="48" cy="66" r="8" fill="#fde2c4" stroke="#c2855c" stroke-width="2.5"/>
      <circle cx="112" cy="66" r="8" fill="#fde2c4" stroke="#c2855c" stroke-width="2.5"/>
      <!-- Head -->
      <circle cx="80" cy="62" r="32" fill="#fde2c4" stroke="#c2855c" stroke-width="3"/>
      <!-- Curly brown/orange hair -->
      <path d="M48,58 Q46,30 70,26 Q84,18 98,28 Q116,32 112,58 Q104,42 90,44 Q76,36 62,46 Q54,44 48,58 Z" fill="#b45309" stroke="#78350f" stroke-width="2.5"/>
      <circle cx="62" cy="29" r="8" fill="#b45309"/>
      <circle cx="80" cy="24" r="9" fill="#b45309"/>
      <circle cx="98" cy="29" r="8" fill="#b45309"/>
      <!-- Eyes & Smile -->
      <circle cx="68" cy="64" r="4" fill="#1e293b"/>
      <circle cx="92" cy="64" r="4" fill="#1e293b"/>
      <circle cx="69.5" cy="62.5" r="1.4" fill="#ffffff"/>
      <circle cx="93.5" cy="62.5" r="1.4" fill="#ffffff"/>
      <circle cx="59" cy="72" r="5" fill="#fda4af" opacity="0.65"/>
      <circle cx="101" cy="72" r="5" fill="#fda4af" opacity="0.65"/>
      <path d="M70,76 Q80,86 90,76" fill="none" stroke="#b91c1c" stroke-width="3.5" stroke-linecap="round"/>
    `, '#eff6ff'),

    bill_hi: wrap(`
      <!-- Speech bubble Hi! -->
      <rect x="92" y="10" width="58" height="36" rx="14" fill="#ffffff" stroke="#0284c7" stroke-width="3.5"/>
      <polygon points="104,44 96,58 118,45" fill="#ffffff" stroke="#0284c7" stroke-width="3.5" stroke-linejoin="round"/>
      <rect x="98" y="38" width="22" height="10" fill="#ffffff"/>
      <text x="121" y="35" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="22" fill="#0284c7">Hi!</text>
      <!-- Shirt -->
      <path d="M32,146 L37,108 Q64,100 91,108 L96,146 Z" fill="#3b82f6" stroke="#1e3a8a" stroke-width="3.5"/>
      <!-- Waving arm -->
      <path d="M89,112 L114,82" stroke="#3b82f6" stroke-width="13" stroke-linecap="round"/>
      <circle cx="117" cy="76" r="10" fill="#fde2c4" stroke="#c2855c" stroke-width="2.5"/>
      <!-- Wave lines -->
      <path d="M128,62 Q136,68 134,78" fill="none" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Head -->
      <rect x="56" y="92" width="16" height="14" fill="#fde2c4"/>
      <circle cx="34" cy="70" r="7" fill="#fde2c4" stroke="#c2855c" stroke-width="2"/>
      <circle cx="94" cy="70" r="7" fill="#fde2c4" stroke="#c2855c" stroke-width="2"/>
      <circle cx="64" cy="68" r="29" fill="#fde2c4" stroke="#c2855c" stroke-width="3"/>
      <path d="M35,62 Q34,34 56,31 Q70,23 84,33 Q97,38 93,62 Q84,48 70,50 Q58,42 46,52 Z" fill="#b45309" stroke="#78350f" stroke-width="2.5"/>
      <circle cx="53" cy="69" r="3.8" fill="#1e293b"/>
      <circle cx="75" cy="69" r="3.8" fill="#1e293b"/>
      <circle cx="45" cy="76" r="4.5" fill="#fda4af" opacity="0.7"/>
      <circle cx="83" cy="76" r="4.5" fill="#fda4af" opacity="0.7"/>
      <path d="M55,80 Q64,89 73,80" fill="none" stroke="#b91c1c" stroke-width="3.2" stroke-linecap="round"/>
    `, '#e0f2fe'),

    bill_bye: wrap(`
      <!-- Speech bubble Bye! -->
      <rect x="46" y="8" width="68" height="32" rx="14" fill="#ffffff" stroke="#ec4899" stroke-width="3.5"/>
      <text x="80" y="31" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="20" fill="#db2777">Bye!</text>
      <!-- Ground -->
      <path d="M8,142 Q80,134 152,142 L152,158 L8,158 Z" fill="#bbf7d0"/>
      <!-- Left girl (waving bye) -->
      <path d="M22,144 L28,108 L54,108 L60,144 Z" fill="#f472b6" stroke="#be185d" stroke-width="3"/>
      <path d="M54,112 L68,90" stroke="#f472b6" stroke-width="9" stroke-linecap="round"/>
      <circle cx="70" cy="86" r="6.5" fill="#fde2c4" stroke="#c2855c" stroke-width="2"/>
      <circle cx="41" cy="80" r="22" fill="#fde2c4" stroke="#c2855c" stroke-width="2.5"/>
      <path d="M19,82 Q18,56 41,56 Q64,56 63,82 Q52,68 41,70 Q30,68 19,82 Z" fill="#1e293b"/>
      <circle cx="19" cy="82" r="8" fill="#1e293b"/>
      <circle cx="34" cy="81" r="2.8" fill="#1e293b"/>
      <circle cx="48" cy="81" r="2.8" fill="#1e293b"/>
      <path d="M35,89 Q41,95 47,89" fill="none" stroke="#be123c" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Right boy Bill (walking away & waving) -->
      <path d="M100,144 L106,108 L132,108 L138,144 Z" fill="#3b82f6" stroke="#1e3a8a" stroke-width="3"/>
      <path d="M106,112 L92,90" stroke="#3b82f6" stroke-width="9" stroke-linecap="round"/>
      <circle cx="90" cy="86" r="6.5" fill="#fde2c4" stroke="#c2855c" stroke-width="2"/>
      <circle cx="119" cy="80" r="22" fill="#fde2c4" stroke="#c2855c" stroke-width="2.5"/>
      <path d="M97,78 Q97,54 119,54 Q141,54 141,78 Q130,65 119,67 Q108,65 97,78 Z" fill="#b45309"/>
      <circle cx="112" cy="81" r="2.8" fill="#1e293b"/>
      <circle cx="126" cy="81" r="2.8" fill="#1e293b"/>
      <path d="M113,89 Q119,95 125,89" fill="none" stroke="#b91c1c" stroke-width="2.5" stroke-linecap="round"/>
    `, '#fdf2f8'),

    // ===================== UNIT 2 =====================
    cake: wrap(`
      <ellipse cx="80" cy="134" rx="58" ry="12" fill="#e2e8f0" stroke="#94a3b8" stroke-width="3"/>
      <!-- Bottom tier -->
      <rect x="30" y="84" width="100" height="46" rx="10" fill="#fde68a" stroke="#d97706" stroke-width="3.5"/>
      <!-- Pink frosting layer -->
      <path d="M30,96 Q42,108 55,96 Q68,108 80,96 Q92,108 105,96 Q118,108 130,96 L130,84 Q130,76 120,76 L40,76 Q30,76 30,84 Z" fill="#f9a8d4" stroke="#db2777" stroke-width="3"/>
      <!-- Top tier -->
      <rect x="48" y="54" width="64" height="28" rx="8" fill="#ffffff" stroke="#f472b6" stroke-width="3"/>
      <!-- Sprinkles -->
      <circle cx="48" cy="112" r="4" fill="#ef4444"/>
      <circle cx="68" cy="118" r="4" fill="#3b82f6"/>
      <circle cx="92" cy="112" r="4" fill="#22c55e"/>
      <circle cx="112" cy="118" r="4" fill="#a855f7"/>
      <!-- Candle -->
      <rect x="75" y="28" width="10" height="28" rx="3" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2.5"/>
      <line x1="75" y1="36" x2="85" y2="33" stroke="#ffffff" stroke-width="2.5"/>
      <line x1="75" y1="45" x2="85" y2="42" stroke="#ffffff" stroke-width="2.5"/>
      <!-- Flame -->
      <path d="M80,10 Q89,20 80,28 Q71,20 80,10 Z" fill="#fbbf24" stroke="#f97316" stroke-width="2"/>
      <circle cx="80" cy="22" r="3.5" fill="#fef08a"/>
      <!-- Strawberries -->
      <circle cx="58" cy="52" r="7" fill="#ef4444"/>
      <circle cx="102" cy="52" r="7" fill="#ef4444"/>
    `, '#fffbeb'),

    car: wrap(`
      <ellipse cx="80" cy="128" rx="60" ry="8" fill="#cbd5e1" opacity="0.65"/>
      <!-- Car top -->
      <path d="M40,78 L56,44 Q62,36 74,36 L104,36 Q116,36 122,46 L132,78 Z" fill="#ef4444" stroke="#991b1b" stroke-width="4" stroke-linejoin="round"/>
      <!-- Windows -->
      <path d="M52,74 L63,48 L84,48 L84,74 Z" fill="#bae6fd" stroke="#1e3a8a" stroke-width="3" stroke-linejoin="round"/>
      <path d="M90,48 L112,48 L122,74 L90,74 Z" fill="#bae6fd" stroke="#1e3a8a" stroke-width="3" stroke-linejoin="round"/>
      <!-- Body -->
      <rect x="18" y="74" width="124" height="38" rx="14" fill="#f87171" stroke="#991b1b" stroke-width="4"/>
      <!-- Stripe -->
      <line x1="26" y1="94" x2="134" y2="94" stroke="#fef08a" stroke-width="4" stroke-linecap="round"/>
      <!-- Headlight -->
      <rect x="132" y="80" width="10" height="12" rx="4" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
      <!-- Wheels -->
      <circle cx="48" cy="112" r="18" fill="#1e293b" stroke="#0f172a" stroke-width="3"/>
      <circle cx="48" cy="112" r="8" fill="#e2e8f0"/>
      <circle cx="112" cy="112" r="18" fill="#1e293b" stroke="#0f172a" stroke-width="3"/>
      <circle cx="112" cy="112" r="8" fill="#e2e8f0"/>
    `, '#fef2f2'),

    cat: wrap(`
      <ellipse cx="80" cy="138" rx="44" ry="8" fill="#cbd5e1" opacity="0.6"/>
      <!-- Tail -->
      <path d="M108,122 Q138,118 134,90 Q132,76 122,82" fill="none" stroke="#f59e0b" stroke-width="11" stroke-linecap="round"/>
      <!-- Body -->
      <ellipse cx="80" cy="108" rx="34" ry="29" fill="#fbbf24" stroke="#b45309" stroke-width="3.5"/>
      <ellipse cx="80" cy="112" rx="18" ry="18" fill="#fef3c7"/>
      <!-- Ears -->
      <polygon points="48,54 44,24 68,40" fill="#fbbf24" stroke="#b45309" stroke-width="3.5" stroke-linejoin="round"/>
      <polygon points="50,48 48,32 62,42" fill="#fda4af"/>
      <polygon points="112,54 116,24 92,40" fill="#fbbf24" stroke="#b45309" stroke-width="3.5" stroke-linejoin="round"/>
      <polygon points="110,48 112,32 98,42" fill="#fda4af"/>
      <!-- Head -->
      <circle cx="80" cy="64" r="32" fill="#fbbf24" stroke="#b45309" stroke-width="3.5"/>
      <!-- Stripes -->
      <path d="M72,36 L74,44 M80,34 L80,45 M88,36 L86,44" stroke="#b45309" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Eyes -->
      <circle cx="67" cy="62" r="5" fill="#1e293b"/>
      <circle cx="93" cy="62" r="5" fill="#1e293b"/>
      <circle cx="68.5" cy="60.5" r="1.8" fill="#ffffff"/>
      <circle cx="94.5" cy="60.5" r="1.8" fill="#ffffff"/>
      <!-- Nose & Mouth -->
      <polygon points="75,70 85,70 80,76" fill="#fb7185"/>
      <path d="M72,78 Q76,84 80,77 Q84,84 88,78" fill="none" stroke="#78350f" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Whiskers -->
      <g stroke="#78350f" stroke-width="2.2" stroke-linecap="round">
        <line x1="42" y1="68" x2="60" y2="71"/><line x1="40" y1="76" x2="59" y2="75"/>
        <line x1="118" y1="68" x2="100" y2="71"/><line x1="120" y1="76" x2="101" y2="75"/>
      </g>
      <!-- Paws -->
      <ellipse cx="64" cy="133" rx="11" ry="7" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>
      <ellipse cx="96" cy="133" rx="11" ry="7" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>
    `, '#fffbeb'),

    cup: wrap(`
      <!-- Saucer -->
      <ellipse cx="76" cy="126" rx="50" ry="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="3.5"/>
      <!-- Handle -->
      <path d="M108,68 C136,68 136,104 106,104" fill="none" stroke="#0ea5e9" stroke-width="11" stroke-linecap="round"/>
      <path d="M108,68 C136,68 136,104 106,104" fill="none" stroke="#e0f2fe" stroke-width="4" stroke-linecap="round"/>
      <!-- Mug body -->
      <path d="M40,56 L112,56 L106,114 Q104,126 76,126 Q48,126 46,114 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="4" stroke-linejoin="round"/>
      <!-- Top rim -->
      <ellipse cx="76" cy="56" rx="36" ry="10" fill="#e0f2fe" stroke="#0369a1" stroke-width="3.5"/>
      <ellipse cx="76" cy="56" rx="28" ry="6" fill="#92400e"/>
      <!-- Cute heart deco -->
      <path d="M76,102 C62,92 62,80 71,80 C74,80 76,83 76,85 C76,83 78,80 81,80 C90,80 90,92 76,102 Z" fill="#ffffff"/>
      <!-- Steam -->
      <path d="M62,38 Q56,28 64,20" fill="none" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M84,36 Q78,26 86,18" fill="none" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round"/>
    `, '#f0f9ff'),

    // ===================== UNIT 3 =====================
    apple: wrap(`
      <ellipse cx="80" cy="140" rx="36" ry="7" fill="#cbd5e1" opacity="0.6"/>
      <!-- Stem -->
      <path d="M80,46 Q82,26 90,18" fill="none" stroke="#78350f" stroke-width="7" stroke-linecap="round"/>
      <!-- Leaf -->
      <path d="M84,32 Q108,14 122,30 Q104,46 84,32 Z" fill="#22c55e" stroke="#15803d" stroke-width="3" stroke-linejoin="round"/>
      <!-- Apple body -->
      <path d="M80,46 C60,32 28,46 30,84 C32,120 58,140 80,130 C102,140 128,120 130,84 C132,46 100,32 80,46 Z" fill="#ef4444" stroke="#991b1b" stroke-width="4" stroke-linejoin="round"/>
      <!-- Shine -->
      <path d="M48,66 Q44,82 52,96" fill="none" stroke="#fecaca" stroke-width="7" stroke-linecap="round" opacity="0.8"/>
      <circle cx="55" cy="56" r="4" fill="#ffffff" opacity="0.75"/>
    `, '#fef2f2'),

    bag: wrap(`
      <ellipse cx="80" cy="140" rx="44" ry="7" fill="#cbd5e1" opacity="0.6"/>
      <!-- Handle -->
      <path d="M54,54 Q54,22 80,22 Q106,22 106,54" fill="none" stroke="#7c3aed" stroke-width="10" stroke-linecap="round"/>
      <!-- Bag body -->
      <rect x="34" y="48" width="92" height="88" rx="18" fill="#a855f7" stroke="#6b21a8" stroke-width="4"/>
      <!-- Flap -->
      <path d="M34,64 Q80,96 126,64 L126,56 Q126,48 114,48 L46,48 Q34,48 34,56 Z" fill="#c084fc" stroke="#6b21a8" stroke-width="3.5"/>
      <!-- Front pocket -->
      <rect x="52" y="92" width="56" height="30" rx="8" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>
      <!-- Clasp -->
      <circle cx="80" cy="78" r="8" fill="#facc15" stroke="#a16207" stroke-width="3"/>
    `, '#faf5ff'),

    can: wrap(`
      <ellipse cx="80" cy="138" rx="34" ry="7" fill="#cbd5e1" opacity="0.6"/>
      <!-- Can cylinder -->
      <rect x="46" y="34" width="68" height="96" rx="10" fill="#ef4444" stroke="#991b1b" stroke-width="4"/>
      <!-- Top & Bottom rims -->
      <ellipse cx="80" cy="34" rx="34" ry="10" fill="#e2e8f0" stroke="#64748b" stroke-width="3.5"/>
      <ellipse cx="80" cy="34" rx="22" ry="5" fill="#cbd5e1"/>
      <path d="M74,31 L86,31 L86,37 L74,37 Z" fill="#94a3b8"/>
      <path d="M46,122 Q80,138 114,122 L114,130 Q80,144 46,130 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="3"/>
      <!-- Decorative wave label -->
      <path d="M46,72 Q80,96 114,72 L114,96 Q80,118 46,96 Z" fill="#ffffff"/>
      <circle cx="80" cy="88" r="9" fill="#facc15"/>
      <line x1="56" y1="54" x2="56" y2="112" stroke="#fca5a5" stroke-width="5" stroke-linecap="round" opacity="0.65"/>
    `, '#fff1f2'),

    hat: wrap(`
      <ellipse cx="80" cy="126" rx="58" ry="10" fill="#cbd5e1" opacity="0.55"/>
      <!-- Cap dome -->
      <path d="M28,96 C26,46 56,34 84,34 C112,34 128,54 128,96 Z" fill="#0ea5e9" stroke="#0369a1" stroke-width="4" stroke-linejoin="round"/>
      <!-- Top button -->
      <circle cx="80" cy="32" r="7" fill="#facc15" stroke="#b45309" stroke-width="2.5"/>
      <!-- Stripe seam -->
      <path d="M80,36 Q66,64 64,96" fill="none" stroke="#0369a1" stroke-width="3" stroke-linecap="round"/>
      <path d="M80,36 Q96,64 98,96" fill="none" stroke="#0369a1" stroke-width="3" stroke-linecap="round"/>
      <!-- Brim -->
      <path d="M28,92 C48,84 102,84 146,104 C132,120 74,118 28,98 Z" fill="#facc15" stroke="#b45309" stroke-width="4" stroke-linejoin="round"/>
      <!-- Star badge -->
      <polygon points="80,54 83,63 92,63 85,69 87,78 80,72 73,78 75,69 68,63 77,63" fill="#fde047" stroke="#ca8a04" stroke-width="1.5"/>
    `, '#f0f9ff'),

    // ===================== UNIT 4 =====================
    desk: wrap(`
      <ellipse cx="80" cy="138" rx="60" ry="7" fill="#cbd5e1" opacity="0.6"/>
      <!-- Legs back -->
      <rect x="30" y="64" width="12" height="70" rx="4" fill="#92400e"/>
      <rect x="118" y="64" width="12" height="70" rx="4" fill="#92400e"/>
      <!-- Drawer cabinet -->
      <rect x="88" y="66" width="42" height="54" rx="4" fill="#d97706" stroke="#78350f" stroke-width="3.5"/>
      <rect x="94" y="74" width="30" height="16" rx="3" fill="#fde68a" stroke="#78350f" stroke-width="2.5"/>
      <circle cx="109" cy="82" r="3" fill="#78350f"/>
      <rect x="94" y="96" width="30" height="16" rx="3" fill="#fde68a" stroke="#78350f" stroke-width="2.5"/>
      <circle cx="109" cy="104" r="3" fill="#78350f"/>
      <!-- Left apron -->
      <rect x="30" y="66" width="58" height="20" fill="#d97706" stroke="#78350f" stroke-width="3.5"/>
      <!-- Desktop surface -->
      <polygon points="16,66 36,44 128,44 144,66" fill="#f59e0b" stroke="#78350f" stroke-width="4" stroke-linejoin="round"/>
      <rect x="16" y="62" width="128" height="12" rx="4" fill="#b45309" stroke="#78350f" stroke-width="3.5"/>
      <!-- Tiny pencil cup on desk -->
      <rect x="52" y="34" width="16" height="18" rx="3" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>
      <line x1="56" y1="22" x2="58" y2="34" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="63" y1="24" x2="62" y2="34" stroke="#facc15" stroke-width="3.5" stroke-linecap="round"/>
    `, '#fffbeb'),

    dog: wrap(`
      <ellipse cx="80" cy="139" rx="44" ry="8" fill="#cbd5e1" opacity="0.6"/>
      <!-- Tail -->
      <path d="M114,114 Q138,104 134,86" fill="none" stroke="#92400e" stroke-width="10" stroke-linecap="round"/>
      <!-- Body -->
      <ellipse cx="80" cy="112" rx="34" ry="26" fill="#d9a066" stroke="#78350f" stroke-width="3.5"/>
      <!-- Red collar -->
      <rect x="56" y="90" width="48" height="10" rx="5" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/>
      <circle cx="80" cy="100" r="6" fill="#facc15" stroke="#b45309" stroke-width="2"/>
      <!-- Floppy ears -->
      <ellipse cx="44" cy="68" rx="14" ry="26" fill="#92400e" stroke="#451a03" stroke-width="3" transform="rotate(14 44 68)"/>
      <ellipse cx="116" cy="68" rx="14" ry="26" fill="#92400e" stroke="#451a03" stroke-width="3" transform="rotate(-14 116 68)"/>
      <!-- Head -->
      <circle cx="80" cy="60" r="32" fill="#e0b07a" stroke="#78350f" stroke-width="3.5"/>
      <!-- Muzzle -->
      <ellipse cx="80" cy="70" rx="17" ry="13" fill="#fef3c7"/>
      <!-- Eyes -->
      <circle cx="67" cy="54" r="4.8" fill="#1e293b"/>
      <circle cx="93" cy="54" r="4.8" fill="#1e293b"/>
      <circle cx="68.5" cy="52.5" r="1.7" fill="#ffffff"/>
      <circle cx="94.5" cy="52.5" r="1.7" fill="#ffffff"/>
      <!-- Nose & happy tongue -->
      <ellipse cx="80" cy="65" rx="7" ry="5" fill="#1e293b"/>
      <path d="M72,74 Q80,82 88,74" fill="none" stroke="#451a03" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M76,77 Q80,89 84,77 Z" fill="#fb7185" stroke="#be123c" stroke-width="1.5"/>
      <!-- Paws -->
      <ellipse cx="62" cy="134" rx="12" ry="7" fill="#fef3c7" stroke="#78350f" stroke-width="2.5"/>
      <ellipse cx="98" cy="134" rx="12" ry="7" fill="#fef3c7" stroke="#78350f" stroke-width="2.5"/>
    `, '#fefce8'),

    door: wrap(`
      <rect x="36" y="18" width="88" height="126" rx="8" fill="#92400e" stroke="#451a03" stroke-width="4"/>
      <!-- Inner wooden door -->
      <rect x="44" y="26" width="72" height="114" rx="4" fill="#d97706" stroke="#78350f" stroke-width="3"/>
      <!-- Panels -->
      <rect x="54" y="38" width="52" height="36" rx="4" fill="#f59e0b" stroke="#92400e" stroke-width="3"/>
      <rect x="54" y="88" width="52" height="40" rx="4" fill="#f59e0b" stroke="#92400e" stroke-width="3"/>
      <!-- Doorknob -->
      <circle cx="104" cy="83" r="7" fill="#fde047" stroke="#a16207" stroke-width="2.5"/>
      <!-- Floor mat -->
      <rect x="30" y="140" width="100" height="8" rx="4" fill="#cbd5e1"/>
    `, '#fff7ed'),

    duck: wrap(`
      <ellipse cx="80" cy="138" rx="42" ry="8" fill="#bae6fd" opacity="0.7"/>
      <!-- Feet -->
      <path d="M62,126 L56,138 L70,136 M92,126 L98,138 L84,136" stroke="#f97316" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <!-- Body -->
      <path d="M36,92 C34,126 68,134 98,128 C126,122 134,94 128,82 C118,90 108,84 96,86 C76,88 54,84 36,92 Z" fill="#fde047" stroke="#ca8a04" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Wing -->
      <path d="M68,98 Q96,92 108,108 Q88,120 68,108 Z" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
      <!-- Head -->
      <circle cx="62" cy="56" r="28" fill="#fde047" stroke="#ca8a04" stroke-width="3.5"/>
      <!-- Tuft -->
      <path d="M60,28 Q64,16 74,26" fill="none" stroke="#ca8a04" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Beak -->
      <path d="M36,56 Q16,58 20,66 Q30,72 44,68 Z" fill="#f97316" stroke="#c2410c" stroke-width="3" stroke-linejoin="round"/>
      <!-- Eye -->
      <circle cx="54" cy="52" r="4.8" fill="#1e293b"/>
      <circle cx="55.5" cy="50.5" r="1.6" fill="#ffffff"/>
      <circle cx="66" cy="62" r="5" fill="#fda4af" opacity="0.7"/>
    `, '#ecfeff'),

    // ===================== UNIT 5 =====================
    chicken: wrap(`
      <!-- Plate -->
      <ellipse cx="80" cy="116" rx="64" ry="24" fill="#f8fafc" stroke="#94a3b8" stroke-width="3.5"/>
      <ellipse cx="80" cy="114" rx="46" ry="14" fill="#e2e8f0"/>
      <!-- Roast Chicken body -->
      <path d="M38,98 C34,60 60,40 90,46 C118,52 126,80 120,104 C112,118 46,118 38,98 Z" fill="#d97706" stroke="#78350f" stroke-width="4" stroke-linejoin="round"/>
      <!-- Highlight -->
      <path d="M56,64 Q76,52 96,60" fill="none" stroke="#fde68a" stroke-width="7" stroke-linecap="round" opacity="0.65"/>
      <!-- Drumstick left & bone -->
      <path d="M40,94 L18,84" stroke="#f8fafc" stroke-width="9" stroke-linecap="round"/>
      <circle cx="15" cy="80" r="5.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="18" cy="90" r="5.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
      <!-- Drumstick right & bone -->
      <path d="M118,94 L142,84" stroke="#f8fafc" stroke-width="9" stroke-linecap="round"/>
      <circle cx="145" cy="80" r="5.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="142" cy="90" r="5.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
      <!-- Herbs -->
      <circle cx="52" cy="116" r="5" fill="#22c55e"/>
      <circle cx="108" cy="116" r="5" fill="#22c55e"/>
      <!-- Steam -->
      <path d="M68,34 Q63,24 70,16 M92,34 Q87,24 94,16" fill="none" stroke="#94a3b8" stroke-width="3.2" stroke-linecap="round"/>
    `, '#fffbeb'),

    chips: wrap(`
      <ellipse cx="80" cy="142" rx="40" ry="7" fill="#cbd5e1" opacity="0.6"/>
      <!-- French fries sticks -->
      <g stroke="#ca8a04" stroke-width="2.5" stroke-linejoin="round">
        <rect x="44" y="34" width="12" height="58" rx="3" fill="#facc15" transform="rotate(-12 50 64)"/>
        <rect x="58" y="24" width="13" height="68" rx="3" fill="#fde047" transform="rotate(-4 64 56)"/>
        <rect x="74" y="18" width="13" height="72" rx="3" fill="#facc15"/>
        <rect x="90" y="26" width="13" height="64" rx="3" fill="#fde047" transform="rotate(6 96 58)"/>
        <rect x="104" y="36" width="12" height="56" rx="3" fill="#facc15" transform="rotate(14 110 64)"/>
        <rect x="64" y="36" width="12" height="56" rx="3" fill="#fbbf24" transform="rotate(-8 70 62)"/>
        <rect x="84" y="34" width="12" height="58" rx="3" fill="#fbbf24" transform="rotate(8 90 62)"/>
      </g>
      <!-- Red box -->
      <path d="M36,68 Q80,82 124,68 L112,138 Q80,144 48,138 Z" fill="#ef4444" stroke="#991b1b" stroke-width="4" stroke-linejoin="round"/>
      <!-- Smile band -->
      <path d="M48,104 Q80,120 112,104" fill="none" stroke="#fde047" stroke-width="7" stroke-linecap="round"/>
    `, '#fef2f2'),

    fish: wrap(`
      <!-- Plate -->
      <ellipse cx="80" cy="116" rx="64" ry="22" fill="#f8fafc" stroke="#94a3b8" stroke-width="3.5"/>
      <!-- Tail -->
      <polygon points="118,78 148,54 142,78 148,104" fill="#38bdf8" stroke="#0369a1" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Fins -->
      <path d="M58,54 Q78,28 100,56 Z" fill="#0ea5e9" stroke="#0369a1" stroke-width="3"/>
      <path d="M68,104 Q82,120 96,104 Z" fill="#0ea5e9" stroke="#0369a1" stroke-width="3"/>
      <!-- Body -->
      <path d="M16,78 C28,44 96,42 122,78 C96,114 28,112 16,78 Z" fill="#60a5fa" stroke="#1e3a8a" stroke-width="4" stroke-linejoin="round"/>
      <!-- Belly highlight -->
      <path d="M36,86 Q68,102 104,86" fill="none" stroke="#e0f2fe" stroke-width="7" stroke-linecap="round" opacity="0.75"/>
      <!-- Gill & Scales -->
      <path d="M50,58 Q58,78 50,98" fill="none" stroke="#1e3a8a" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M68,66 Q76,72 68,78 M84,66 Q92,72 84,78 M76,78 Q84,84 76,90 M94,78 Q102,84 94,90" fill="none" stroke="#1e40af" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Eye & Smile -->
      <circle cx="36" cy="72" r="6" fill="#ffffff" stroke="#1e3a8a" stroke-width="2.5"/>
      <circle cx="35" cy="72" r="3" fill="#0f172a"/>
      <path d="M18,82 Q24,87 30,84" fill="none" stroke="#1e3a8a" stroke-width="2.5" stroke-linecap="round"/>
    `, '#ecfeff'),

    milk: wrap(`
      <ellipse cx="80" cy="142" rx="38" ry="7" fill="#cbd5e1" opacity="0.6"/>
      <!-- Carton body -->
      <rect x="44" y="54" width="72" height="84" rx="6" fill="#ffffff" stroke="#0284c7" stroke-width="4"/>
      <!-- Gable roof -->
      <polygon points="44,54 64,26 116,26 116,54" fill="#e0f2fe" stroke="#0284c7" stroke-width="4" stroke-linejoin="round"/>
      <polygon points="44,54 64,26 84,54" fill="#38bdf8" stroke="#0284c7" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Blue stripe -->
      <rect x="46" y="106" width="68" height="30" fill="#38bdf8"/>
      <text x="80" y="128" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="18" fill="#ffffff">MILK</text>
      <!-- Cute milk splash / cow face -->
      <circle cx="80" cy="79" r="16" fill="#f8fafc" stroke="#64748b" stroke-width="2.5"/>
      <ellipse cx="80" cy="85" rx="10" ry="6" fill="#fecdd3"/>
      <circle cx="74" cy="76" r="2.2" fill="#1e293b"/>
      <circle cx="86" cy="76" r="2.2" fill="#1e293b"/>
      <ellipse cx="64" cy="68" rx="5" ry="3" fill="#334155" transform="rotate(-20 64 68)"/>
      <ellipse cx="96" cy="68" rx="5" ry="3" fill="#334155" transform="rotate(20 96 68)"/>
      <!-- Cap -->
      <rect x="92" y="16" width="16" height="10" rx="3" fill="#0284c7"/>
    `, '#f0f9ff'),

    // ===================== UNIT 6 =====================
    bell: wrap(`
      <ellipse cx="80" cy="140" rx="44" ry="7" fill="#cbd5e1" opacity="0.6"/>
      <!-- Handle ring -->
      <circle cx="80" cy="24" r="10" fill="none" stroke="#b45309" stroke-width="6"/>
      <!-- Bell body -->
      <path d="M80,32 C50,32 42,60 40,86 C38,104 28,112 24,120 L136,120 C132,112 122,104 120,86 C118,60 110,32 80,32 Z" fill="#facc15" stroke="#b45309" stroke-width="4" stroke-linejoin="round"/>
      <!-- Rim -->
      <rect x="20" y="114" width="120" height="14" rx="7" fill="#eab308" stroke="#b45309" stroke-width="3.5"/>
      <!-- Clapper -->
      <circle cx="80" cy="132" r="11" fill="#ca8a04" stroke="#78350f" stroke-width="3"/>
      <!-- Shine -->
      <path d="M56,56 Q52,78 46,98" fill="none" stroke="#fef9c3" stroke-width="7" stroke-linecap="round" opacity="0.8"/>
    `, '#fffbeb'),

    pen: wrap(`
      <ellipse cx="80" cy="138" rx="50" ry="7" fill="#cbd5e1" opacity="0.5"/>
      <g transform="rotate(-42 80 80)">
        <!-- Cap/barrel -->
        <rect x="30" y="64" width="76" height="28" rx="10" fill="#2563eb" stroke="#1e3a8a" stroke-width="3.5"/>
        <!-- Gold band -->
        <rect x="86" y="64" width="10" height="28" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
        <!-- Clip -->
        <rect x="38" y="56" width="38" height="8" rx="4" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
        <!-- Fountain nib -->
        <polygon points="106,66 138,78 106,90" fill="#e2e8f0" stroke="#475569" stroke-width="3" stroke-linejoin="round"/>
        <line x1="114" y1="78" x2="136" y2="78" stroke="#334155" stroke-width="2.5"/>
        <circle cx="116" cy="78" r="3" fill="#334155"/>
      </g>
    `, '#eff6ff'),

    pencil: wrap(`
      <ellipse cx="80" cy="138" rx="50" ry="7" fill="#cbd5e1" opacity="0.5"/>
      <g transform="rotate(-42 80 80)">
        <!-- Eraser -->
        <rect x="20" y="64" width="18" height="28" rx="6" fill="#f472b6" stroke="#be185d" stroke-width="3.5"/>
        <!-- Metal ferrule -->
        <rect x="36" y="64" width="14" height="28" fill="#cbd5e1" stroke="#475569" stroke-width="3"/>
        <line x1="41" y1="66" x2="41" y2="90" stroke="#64748b" stroke-width="2"/>
        <line x1="45" y1="66" x2="45" y2="90" stroke="#64748b" stroke-width="2"/>
        <!-- Wooden yellow barrel -->
        <rect x="50" y="64" width="60" height="28" fill="#facc15" stroke="#a16207" stroke-width="3.5"/>
        <line x1="50" y1="73" x2="110" y2="73" stroke="#eab308" stroke-width="3"/>
        <line x1="50" y1="83" x2="110" y2="83" stroke="#eab308" stroke-width="3"/>
        <!-- Sharpened wood tip -->
        <polygon points="110,64 140,78 110,92" fill="#fde68a" stroke="#a16207" stroke-width="3" stroke-linejoin="round"/>
        <!-- Graphite tip -->
        <polygon points="128,72.5 140,78 128,83.5" fill="#1e293b"/>
      </g>
    `, '#fefce8'),

    red: wrap(`
      <!-- Big red paint splash -->
      <path d="M80,22 C106,18 116,40 132,48 C148,56 144,82 128,94 C138,118 114,138 92,126 C74,142 42,136 38,112 C18,104 16,74 36,62 C32,36 56,26 80,22 Z" fill="#ef4444" stroke="#991b1b" stroke-width="4"/>
      <circle cx="132" cy="118" r="10" fill="#ef4444" stroke="#991b1b" stroke-width="3"/>
      <circle cx="28" cy="36" r="8" fill="#ef4444" stroke="#991b1b" stroke-width="3"/>
      <!-- Gloss -->
      <path d="M54,54 Q66,40 86,42" fill="none" stroke="#fecaca" stroke-width="8" stroke-linecap="round" opacity="0.75"/>
      <text x="80" y="90" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="30" fill="#ffffff">RED</text>
    `, '#fef2f2'),

    // Unit 6 bright red variants
    red_pen: wrap(`
      <g transform="rotate(-42 80 80)">
        <rect x="30" y="64" width="76" height="28" rx="10" fill="#ef4444" stroke="#991b1b" stroke-width="3.5"/>
        <rect x="86" y="64" width="10" height="28" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
        <rect x="38" y="56" width="38" height="8" rx="4" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
        <polygon points="106,66 138,78 106,90" fill="#e2e8f0" stroke="#475569" stroke-width="3" stroke-linejoin="round"/>
        <line x1="114" y1="78" x2="136" y2="78" stroke="#334155" stroke-width="2.5"/>
      </g>
    `, '#fef2f2'),

    red_pencil: wrap(`
      <g transform="rotate(-42 80 80)">
        <rect x="20" y="64" width="18" height="28" rx="6" fill="#fda4af" stroke="#be123c" stroke-width="3.5"/>
        <rect x="36" y="64" width="14" height="28" fill="#cbd5e1" stroke="#475569" stroke-width="3"/>
        <rect x="50" y="64" width="60" height="28" fill="#ef4444" stroke="#991b1b" stroke-width="3.5"/>
        <line x1="50" y1="73" x2="110" y2="73" stroke="#fca5a5" stroke-width="2.5"/>
        <polygon points="110,64 140,78 110,92" fill="#fde68a" stroke="#a16207" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="128,72.5 140,78 128,83.5" fill="#1e293b"/>
      </g>
    `, '#fef2f2'),

    red_bell: wrap(`
      <circle cx="80" cy="24" r="10" fill="none" stroke="#991b1b" stroke-width="6"/>
      <path d="M80,32 C50,32 42,60 40,86 C38,104 28,112 24,120 L136,120 C132,112 122,104 120,86 C118,60 110,32 80,32 Z" fill="#ef4444" stroke="#991b1b" stroke-width="4" stroke-linejoin="round"/>
      <rect x="20" y="114" width="120" height="14" rx="7" fill="#dc2626" stroke="#991b1b" stroke-width="3.5"/>
      <circle cx="80" cy="132" r="11" fill="#fbbf24" stroke="#b45309" stroke-width="3"/>
      <path d="M56,56 Q52,78 46,98" fill="none" stroke="#fecaca" stroke-width="7" stroke-linecap="round" opacity="0.7"/>
    `, '#fef2f2'),

    red_desk: wrap(`
      <rect x="30" y="64" width="12" height="70" rx="4" fill="#991b1b"/>
      <rect x="118" y="64" width="12" height="70" rx="4" fill="#991b1b"/>
      <rect x="88" y="66" width="42" height="54" rx="4" fill="#dc2626" stroke="#7f1d1d" stroke-width="3.5"/>
      <rect x="94" y="74" width="30" height="16" rx="3" fill="#fecaca" stroke="#7f1d1d" stroke-width="2.5"/>
      <rect x="94" y="96" width="30" height="16" rx="3" fill="#fecaca" stroke="#7f1d1d" stroke-width="2.5"/>
      <rect x="30" y="66" width="58" height="20" fill="#dc2626" stroke="#7f1d1d" stroke-width="3.5"/>
      <polygon points="16,66 36,44 128,44 144,66" fill="#ef4444" stroke="#7f1d1d" stroke-width="4" stroke-linejoin="round"/>
      <rect x="16" y="62" width="128" height="12" rx="4" fill="#b91c1c" stroke="#7f1d1d" stroke-width="3.5"/>
    `, '#fef2f2'),

    // ===================== UNIT 7 =====================
    garden: wrap(`
      <!-- Sun -->
      <circle cx="128" cy="30" r="15" fill="#fde047" stroke="#f59e0b" stroke-width="3"/>
      <!-- Fence -->
      <g fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5">
        <rect x="14" y="66" width="14" height="32" rx="3"/>
        <rect x="32" y="66" width="14" height="32" rx="3"/>
        <rect x="50" y="66" width="14" height="32" rx="3"/>
        <rect x="68" y="66" width="14" height="32" rx="3"/>
        <rect x="86" y="66" width="14" height="32" rx="3"/>
        <rect x="104" y="66" width="14" height="32" rx="3"/>
        <rect x="122" y="66" width="14" height="32" rx="3"/>
      </g>
      <rect x="12" y="78" width="132" height="7" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
      <!-- Trees -->
      <rect x="34" y="54" width="10" height="30" fill="#78350f"/>
      <circle cx="39" cy="44" r="22" fill="#22c55e" stroke="#15803d" stroke-width="3"/>
      <circle cx="118" cy="60" r="17" fill="#4ade80" stroke="#15803d" stroke-width="3"/>
      <!-- Rolling green grass -->
      <path d="M0,96 Q80,82 160,96 L160,160 L0,160 Z" fill="#4ade80"/>
      <path d="M0,118 Q80,104 160,118 L160,160 L0,160 Z" fill="#22c55e"/>
      <!-- Flowers -->
      <g>
        <circle cx="30" cy="118" r="8" fill="#f472b6"/><circle cx="30" cy="118" r="3.5" fill="#fde047"/>
        <circle cx="62" cy="130" r="9" fill="#fb923c"/><circle cx="62" cy="130" r="4" fill="#fef08a"/>
        <circle cx="96" cy="116" r="8" fill="#c084fc"/><circle cx="96" cy="116" r="3.5" fill="#fde047"/>
        <circle cx="128" cy="130" r="9" fill="#f43f5e"/><circle cx="128" cy="130" r="4" fill="#fde047"/>
      </g>
    `, '#e0f2fe'),

    gate: wrap(`
      <!-- Ground path -->
      <rect x="0" y="122" width="160" height="38" fill="#bbf7d0"/>
      <polygon points="56,122 104,122 122,160 38,160" fill="#fde68a"/>
      <!-- Left & right brick pillars -->
      <rect x="16" y="42" width="24" height="86" rx="4" fill="#d97706" stroke="#78350f" stroke-width="3.5"/>
      <rect x="12" y="34" width="32" height="12" rx="4" fill="#b45309" stroke="#78350f" stroke-width="3"/>
      <rect x="120" y="42" width="24" height="86" rx="4" fill="#d97706" stroke="#78350f" stroke-width="3.5"/>
      <rect x="116" y="34" width="32" height="12" rx="4" fill="#b45309" stroke="#78350f" stroke-width="3"/>
      <!-- Wooden arched gate -->
      <path d="M44,124 L44,54 Q80,30 116,54 L116,124 Z" fill="#fef3c7" stroke="#92400e" stroke-width="4" stroke-linejoin="round"/>
      <!-- Gate bars -->
      <g stroke="#b45309" stroke-width="4">
        <line x1="60" y1="48" x2="60" y2="122"/>
        <line x1="80" y1="42" x2="80" y2="124"/>
        <line x1="100" y1="48" x2="100" y2="122"/>
        <line x1="44" y1="84" x2="116" y2="84"/>
      </g>
      <!-- Gate latch -->
      <circle cx="72" cy="84" r="4.5" fill="#451a03"/>
      <circle cx="88" cy="84" r="4.5" fill="#451a03"/>
    `, '#f0fdf4'),

    girl: wrap(`
      <!-- Pigtails -->
      <path d="M44,68 Q22,82 26,104 Q38,108 46,92 Z" fill="#451a03"/>
      <path d="M116,68 Q138,82 134,104 Q122,108 114,92 Z" fill="#451a03"/>
      <!-- Pink bows -->
      <circle cx="44" cy="68" r="8" fill="#ec4899" stroke="#be185d" stroke-width="2.5"/>
      <circle cx="116" cy="68" r="8" fill="#ec4899" stroke="#be185d" stroke-width="2.5"/>
      <!-- Dress -->
      <path d="M48,144 L56,102 Q80,96 104,102 L112,144 Z" fill="#f472b6" stroke="#be185d" stroke-width="3.5"/>
      <!-- Collar -->
      <path d="M62,102 L80,116 L98,102" fill="#ffffff" stroke="#be185d" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- Neck -->
      <rect x="72" y="88" width="16" height="16" fill="#fde2c4"/>
      <!-- Face -->
      <circle cx="80" cy="64" r="32" fill="#fde2c4" stroke="#c2855c" stroke-width="3"/>
      <!-- Bangs -->
      <path d="M48,60 Q48,28 80,28 Q112,28 112,60 Q98,42 84,48 Q72,40 60,48 Q52,46 48,60 Z" fill="#451a03"/>
      <!-- Eyes & Smile -->
      <circle cx="67" cy="66" r="4.2" fill="#1e293b"/>
      <circle cx="93" cy="66" r="4.2" fill="#1e293b"/>
      <circle cx="68.5" cy="64.5" r="1.4" fill="#ffffff"/>
      <circle cx="94.5" cy="64.5" r="1.4" fill="#ffffff"/>
      <circle cx="58" cy="74" r="5" fill="#fda4af" opacity="0.7"/>
      <circle cx="102" cy="74" r="5" fill="#fda4af" opacity="0.7"/>
      <path d="M70,79 Q80,88 90,79" fill="none" stroke="#be123c" stroke-width="3.2" stroke-linecap="round"/>
    `, '#fdf2f8'),

    goat: wrap(`
      <ellipse cx="82" cy="140" rx="46" ry="7" fill="#bbf7d0"/>
      <!-- Legs -->
      <rect x="54" y="102" width="10" height="34" rx="4" fill="#f8fafc" stroke="#64748b" stroke-width="3"/>
      <rect x="96" y="102" width="10" height="34" rx="4" fill="#f8fafc" stroke="#64748b" stroke-width="3"/>
      <rect x="54" y="128" width="10" height="9" rx="2" fill="#334155"/>
      <rect x="96" y="128" width="10" height="9" rx="2" fill="#334155"/>
      <!-- Tail -->
      <polygon points="116,80 132,68 124,90" fill="#f8fafc" stroke="#64748b" stroke-width="3" stroke-linejoin="round"/>
      <!-- Body -->
      <ellipse cx="86" cy="94" rx="38" ry="26" fill="#ffffff" stroke="#64748b" stroke-width="3.5"/>
      <!-- Horns -->
      <path d="M48,44 Q42,20 58,20" fill="none" stroke="#92400e" stroke-width="6" stroke-linecap="round"/>
      <path d="M64,42 Q64,18 78,22" fill="none" stroke="#92400e" stroke-width="6" stroke-linecap="round"/>
      <!-- Ear -->
      <ellipse cx="70" cy="54" rx="12" ry="6" fill="#f1f5f9" stroke="#64748b" stroke-width="2.5" transform="rotate(-18 70 54)"/>
      <!-- Head -->
      <path d="M44,44 C30,48 16,66 22,78 C28,88 50,84 62,74 C70,66 64,42 44,44 Z" fill="#ffffff" stroke="#64748b" stroke-width="3.5"/>
      <!-- Beard -->
      <path d="M26,80 L22,96 L34,88 Z" fill="#e2e8f0" stroke="#64748b" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- Eye & nose -->
      <circle cx="46" cy="58" r="4" fill="#1e293b"/>
      <circle cx="26" cy="70" r="3" fill="#475569"/>
    `, '#f0fdf4'),

    // ===================== UNIT 8 =====================
    hair: wrap(`
      <!-- Subtle back shoulders -->
      <path d="M52,144 Q80,126 108,144 Z" fill="#93c5fd" opacity="0.65"/>
      <!-- Highlight sparkles around hair -->
      <text x="26" y="42" font-size="18" fill="#f59e0b">✦</text>
      <text x="122" y="38" font-size="16" fill="#ec4899">✦</text>
      <!-- Long twin braided pigtails (focus on HAIR!) -->
      <path d="M44,68 C22,86 24,116 32,134 C42,136 52,120 48,96 Z" fill="#5c2d16" stroke="#3b1d0e" stroke-width="3.5"/>
      <path d="M116,68 C138,86 136,116 128,134 C118,136 108,120 112,96 Z" fill="#5c2d16" stroke="#3b1d0e" stroke-width="3.5"/>
      <!-- Full head of hair (back view so unmistakably HAIR not face/head) -->
      <path d="M42,88 C36,42 54,22 80,22 C106,22 124,42 118,88 C108,108 52,108 42,88 Z" fill="#6b3419" stroke="#3b1d0e" stroke-width="4"/>
      <!-- Hair shine arcs -->
      <path d="M56,48 Q80,34 104,48" fill="none" stroke="#a46642" stroke-width="6" stroke-linecap="round" opacity="0.7"/>
      <path d="M62,64 Q80,54 98,64" fill="none" stroke="#a46642" stroke-width="4.5" stroke-linecap="round" opacity="0.55"/>
      <!-- Hair bows -->
      <circle cx="44" cy="76" r="10" fill="#ec4899" stroke="#be185d" stroke-width="3"/>
      <circle cx="116" cy="76" r="10" fill="#ec4899" stroke="#be185d" stroke-width="3"/>
      <circle cx="44" cy="76" r="4" fill="#fbcfe8"/>
      <circle cx="116" cy="76" r="4" fill="#fbcfe8"/>
      <!-- Small neck hint -->
      <rect x="70" y="106" width="20" height="22" rx="8" fill="#fde2c4"/>
    `, '#fff7ed'),

    hand: wrap(`
      <path d="
        M58,138 L58,104 L34,82 C28,76 34,64 43,70 L58,84
        L58,36 C58,26 72,26 72,36 L72,72
        L74,24 C74,14 89,14 89,24 L89,70
        L92,30 C92,20 106,20 106,30 L106,74
        L109,50 C109,40 122,42 122,52 L120,98
        C120,122 106,138 88,138 Z
      " fill="#fde2c4" stroke="#c2855c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
      <!-- Palm lines -->
      <path d="M66,94 Q88,88 106,102" fill="none" stroke="#c2855c" stroke-width="2.5" stroke-linecap="round" opacity="0.65"/>
      <path d="M74,116 Q88,112 96,120" fill="none" stroke="#c2855c" stroke-width="2.5" stroke-linecap="round" opacity="0.65"/>
    `, '#fff7ed'),

    head: wrap(`
      <!-- Highlight ring around head -->
      <circle cx="80" cy="72" r="56" fill="none" stroke="#f97316" stroke-width="3.5" stroke-dasharray="8 7"/>
      <!-- Neck & collar -->
      <rect x="70" y="114" width="20" height="22" fill="#fde2c4"/>
      <path d="M52,146 Q80,130 108,146 Z" fill="#38bdf8"/>
      <!-- Ears -->
      <circle cx="40" cy="76" r="10" fill="#fde2c4" stroke="#c2855c" stroke-width="3"/>
      <circle cx="120" cy="76" r="10" fill="#fde2c4" stroke="#c2855c" stroke-width="3"/>
      <!-- Full head -->
      <circle cx="80" cy="72" r="40" fill="#fde2c4" stroke="#c2855c" stroke-width="3.5"/>
      <!-- Short simple hair cap -->
      <path d="M40,66 Q44,28 80,28 Q116,28 120,66 Q104,48 80,50 Q56,48 40,66 Z" fill="#334155"/>
      <!-- Face features -->
      <circle cx="65" cy="74" r="5" fill="#1e293b"/>
      <circle cx="95" cy="74" r="5" fill="#1e293b"/>
      <circle cx="67" cy="72" r="1.8" fill="#ffffff"/>
      <circle cx="97" cy="72" r="1.8" fill="#ffffff"/>
      <circle cx="55" cy="84" r="6" fill="#fda4af" opacity="0.7"/>
      <circle cx="105" cy="84" r="6" fill="#fda4af" opacity="0.7"/>
      <path d="M68,90 Q80,101 92,90" fill="none" stroke="#be123c" stroke-width="3.5" stroke-linecap="round"/>
    `, '#fff7ed'),

    horse: wrap(`
      <ellipse cx="84" cy="140" rx="48" ry="7" fill="#cbd5e1" opacity="0.6"/>
      <!-- Tail -->
      <path d="M122,82 Q146,90 140,122" fill="none" stroke="#451a03" stroke-width="11" stroke-linecap="round"/>
      <!-- Legs -->
      <rect x="52" y="102" width="11" height="36" rx="4" fill="#92400e" stroke="#451a03" stroke-width="3"/>
      <rect x="102" y="102" width="11" height="36" rx="4" fill="#92400e" stroke="#451a03" stroke-width="3"/>
      <rect x="52" y="130" width="11" height="8" rx="2" fill="#1e293b"/>
      <rect x="102" y="130" width="11" height="8" rx="2" fill="#1e293b"/>
      <!-- Body -->
      <ellipse cx="86" cy="92" rx="40" ry="25" fill="#b45309" stroke="#451a03" stroke-width="3.5"/>
      <!-- Neck -->
      <path d="M54,84 L44,44 L66,40 L76,82 Z" fill="#b45309" stroke="#451a03" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Mane -->
      <path d="M62,36 Q78,44 72,62 Q82,66 78,80" fill="none" stroke="#451a03" stroke-width="10" stroke-linecap="round"/>
      <!-- Ears -->
      <polygon points="48,36 44,18 58,32" fill="#b45309" stroke="#451a03" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="60,34 64,18 70,34" fill="#b45309" stroke="#451a03" stroke-width="3" stroke-linejoin="round"/>
      <!-- Snout / Head -->
      <path d="M46,32 C28,38 14,58 20,70 C28,80 54,70 66,54 C72,44 62,28 46,32 Z" fill="#b45309" stroke="#451a03" stroke-width="3.5"/>
      <!-- Cream muzzle -->
      <ellipse cx="26" cy="64" rx="10" ry="8" fill="#fde68a" opacity="0.85"/>
      <circle cx="24" cy="63" r="2.2" fill="#451a03"/>
      <!-- Eye -->
      <circle cx="48" cy="46" r="4" fill="#1e293b"/>
      <circle cx="49" cy="45" r="1.4" fill="#ffffff"/>
    `, '#fffbeb')
  };

  // ===================== HK2: UNIT 9–16 =====================
  Object.assign(ILLUSTRATIONS, {
    clock: wrap(`
      <ellipse cx="80" cy="142" rx="46" ry="7" fill="#cbd5e1" opacity="0.6"/><circle cx="80" cy="78" r="58" fill="#38bdf8" stroke="#0369a1" stroke-width="4"/><circle cx="80" cy="78" r="45" fill="#ffffff"/><g stroke="#334155" stroke-width="4" stroke-linecap="round"><path d="M80,38 v8 M80,110 v8 M40,78 h8 M112,78 h8"/><path d="M80,78 V52 M80,78 L100,88" stroke-width="6"/></g><circle cx="80" cy="78" r="6" fill="#ef4444"/>
    `, '#f0f9ff'),
    lock: wrap(`
      <ellipse cx="80" cy="142" rx="46" ry="7" fill="#cbd5e1" opacity="0.6"/><path d="M52,76 V54 C52,16 108,16 108,54 V76" fill="none" stroke="#94a3b8" stroke-width="14" stroke-linecap="round"/><rect x="34" y="70" width="92" height="68" rx="16" fill="#fbbf24" stroke="#b45309" stroke-width="4"/><circle cx="80" cy="98" r="11" fill="#78350f"/><path d="M75,102 L72,122 H88 L85,102 Z" fill="#78350f"/>
    `, '#fffbeb'),
    mop: wrap(`
      <ellipse cx="80" cy="142" rx="50" ry="7" fill="#cbd5e1" opacity="0.6"/><line x1="118" y1="14" x2="70" y2="98" stroke="#b45309" stroke-width="9" stroke-linecap="round"/><rect x="48" y="92" width="44" height="14" rx="6" fill="#0ea5e9" stroke="#0369a1" stroke-width="3" transform="rotate(30 70 99)"/><g stroke="#e2e8f0" stroke-width="8" stroke-linecap="round" fill="none"><path d="M52,98 Q34,116 28,138 M60,104 Q50,122 46,140 M70,108 Q68,124 66,140 M80,112 Q84,126 88,140"/></g><g stroke="#94a3b8" stroke-width="2" fill="none"><path d="M52,98 Q34,116 28,138 M70,108 Q68,124 66,140"/></g>
    `, '#ecfeff'),
    pot: wrap(`
      <ellipse cx="80" cy="142" rx="54" ry="7" fill="#cbd5e1" opacity="0.6"/><path d="M34,70 H126 V116 Q126,138 104,138 H56 Q34,138 34,116 Z" fill="#ef4444" stroke="#991b1b" stroke-width="4"/><path d="M34,84 H18 M126,84 H142" stroke="#334155" stroke-width="10" stroke-linecap="round"/><ellipse cx="80" cy="68" rx="52" ry="12" fill="#fca5a5" stroke="#991b1b" stroke-width="4"/><rect x="70" y="48" width="20" height="14" rx="6" fill="#334155"/><path d="M56,40 Q50,30 58,20 M104,40 Q98,30 106,20" fill="none" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
    `, '#fef2f2'),
    mango: wrap(`
      <ellipse cx="80" cy="142" rx="46" ry="7" fill="#cbd5e1" opacity="0.6"/><path d="M84,34 C128,38 140,88 112,120 C86,150 36,136 30,102 C24,66 50,32 84,34 Z" fill="#fbbf24" stroke="#d97706" stroke-width="4"/><path d="M112,60 C132,88 120,122 94,134 C118,108 122,86 112,60 Z" fill="#f97316" opacity="0.7"/><path d="M84,34 Q82,22 88,14" fill="none" stroke="#78350f" stroke-width="5" stroke-linecap="round"/><path d="M86,24 Q108,6 126,20 Q108,38 86,24 Z" fill="#22c55e" stroke="#15803d" stroke-width="3"/>
    `, '#fff7ed'),
    mother: wrap(`
      <ellipse cx="80" cy="148" rx="36" ry="7" fill="#cbd5e1" opacity="0.6"/><path d="M42,62 C38,18 122,18 118,62 L126,112 Q104,120 100,92 H60 Q56,120 34,112 Z" fill="#7c2d12"/><path d="M48,146 L54,104 Q80,94 106,104 L112,146 Z" fill="#ec4899" stroke="#be185d" stroke-width="3.5"/><rect x="72" y="88" width="16" height="14" fill="#fde2c4"/><circle cx="80" cy="62" r="32" fill="#fde2c4" stroke="#c2855c" stroke-width="3"/><path d="M48,58 Q50,30 80,30 Q110,30 112,58 Q92,56 84,40 Q72,56 48,58 Z" fill="#7c2d12"/><circle cx="68" cy="66" r="4" fill="#1e293b"/><circle cx="92" cy="66" r="4" fill="#1e293b"/><path d="M70,76 Q80,85 90,76" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/><circle cx="48" cy="78" r="4" fill="#fbbf24"/><circle cx="112" cy="78" r="4" fill="#fbbf24"/><path d="M80,132 C68,122 72,112 80,119 C88,112 92,122 80,132 Z" fill="#ffffff"/>
    `, '#fdf2f8'),
    monkey: wrap(`
      <ellipse cx="80" cy="142" rx="46" ry="7" fill="#cbd5e1" opacity="0.6"/><circle cx="34" cy="70" r="20" fill="#92400e"/><circle cx="34" cy="70" r="11" fill="#fcd9b6"/><circle cx="126" cy="70" r="20" fill="#92400e"/><circle cx="126" cy="70" r="11" fill="#fcd9b6"/><circle cx="80" cy="76" r="50" fill="#92400e" stroke="#451a03" stroke-width="3.5"/><path d="M80,56 C66,38 40,52 48,74 C36,96 56,120 80,118 C104,120 124,96 112,74 C120,52 94,38 80,56 Z" fill="#fcd9b6"/><circle cx="65" cy="72" r="5" fill="#1e293b"/><circle cx="95" cy="72" r="5" fill="#1e293b"/><circle cx="75" cy="88" r="2.5" fill="#451a03"/><circle cx="85" cy="88" r="2.5" fill="#451a03"/><path d="M64,98 Q80,107 96,98" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
    `, '#f0fdf4'),
    mouse: wrap(`
      <ellipse cx="80" cy="142" rx="52" ry="7" fill="#cbd5e1" opacity="0.6"/><path d="M112,116 Q150,116 140,78" fill="none" stroke="#f9a8d4" stroke-width="6" stroke-linecap="round"/><ellipse cx="80" cy="106" rx="42" ry="30" fill="#cbd5e1" stroke="#64748b" stroke-width="3.5"/><circle cx="34" cy="46" r="20" fill="#cbd5e1" stroke="#64748b" stroke-width="3.5"/><circle cx="34" cy="46" r="10" fill="#fbcfe8"/><circle cx="90" cy="40" r="20" fill="#cbd5e1" stroke="#64748b" stroke-width="3.5"/><circle cx="90" cy="40" r="10" fill="#fbcfe8"/><circle cx="62" cy="76" r="34" fill="#cbd5e1" stroke="#64748b" stroke-width="3.5"/><circle cx="50" cy="70" r="4" fill="#1e293b"/><circle cx="74" cy="70" r="4" fill="#1e293b"/><circle cx="60" cy="86" r="5" fill="#f472b6"/><path d="M50,88 L24,84 M50,93 L26,100 M72,88 L98,84 M72,93 L96,100" stroke="#64748b" stroke-width="2"/>
    `, '#f8fafc'),
    bus: wrap(`
      <ellipse cx="80" cy="142" rx="64" ry="7" fill="#cbd5e1" opacity="0.6"/><rect x="14" y="40" width="132" height="80" rx="16" fill="#facc15" stroke="#a16207" stroke-width="4"/><g fill="#bae6fd" stroke="#1e3a8a" stroke-width="2.5"><rect x="24" y="54" width="24" height="26" rx="4"/><rect x="54" y="54" width="24" height="26" rx="4"/><rect x="84" y="54" width="24" height="26" rx="4"/><rect x="116" y="54" width="22" height="50" rx="4"/></g><rect x="18" y="92" width="92" height="9" fill="#ef4444"/><circle cx="42" cy="122" r="16" fill="#1e293b"/><circle cx="42" cy="122" r="6" fill="#e2e8f0"/><circle cx="114" cy="122" r="16" fill="#1e293b"/><circle cx="114" cy="122" r="6" fill="#e2e8f0"/>
    `, '#f0f9ff'),
    truck: wrap(`
      <ellipse cx="80" cy="142" rx="64" ry="7" fill="#cbd5e1" opacity="0.6"/><rect x="12" y="48" width="86" height="68" rx="8" fill="#22c55e" stroke="#15803d" stroke-width="4"/><path d="M98,66 H126 L148,92 V116 H98 Z" fill="#3b82f6" stroke="#1e3a8a" stroke-width="4" stroke-linejoin="round"/><path d="M108,74 H123 L136,92 H108 Z" fill="#bae6fd"/><circle cx="40" cy="122" r="16" fill="#1e293b"/><circle cx="40" cy="122" r="6" fill="#e2e8f0"/><circle cx="120" cy="122" r="16" fill="#1e293b"/><circle cx="120" cy="122" r="6" fill="#e2e8f0"/>
    `, '#ecfdf5'),
    sun: wrap(`
      <g stroke="#f59e0b" stroke-width="9" stroke-linecap="round"><line x1="80" y1="12" x2="80" y2="28" transform="rotate(0 80 80)"/><line x1="80" y1="12" x2="80" y2="28" transform="rotate(45 80 80)"/><line x1="80" y1="12" x2="80" y2="28" transform="rotate(90 80 80)"/><line x1="80" y1="12" x2="80" y2="28" transform="rotate(135 80 80)"/><line x1="80" y1="12" x2="80" y2="28" transform="rotate(180 80 80)"/><line x1="80" y1="12" x2="80" y2="28" transform="rotate(225 80 80)"/><line x1="80" y1="12" x2="80" y2="28" transform="rotate(270 80 80)"/><line x1="80" y1="12" x2="80" y2="28" transform="rotate(315 80 80)"/></g><circle cx="80" cy="80" r="40" fill="#fde047" stroke="#d97706" stroke-width="4"/><circle cx="67" cy="74" r="5" fill="#1e293b"/><circle cx="93" cy="74" r="5" fill="#1e293b"/><path d="M64,90 Q80,99 96,90" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/><circle cx="58" cy="90" r="6" fill="#fb7185" opacity="0.6"/><circle cx="102" cy="90" r="6" fill="#fb7185" opacity="0.6"/>
    `, '#eff6ff'),
    running: wrap(`
      <ellipse cx="80" cy="142" rx="52" ry="7" fill="#cbd5e1" opacity="0.6"/><circle cx="94" cy="32" r="20" fill="#fde2c4" stroke="#c2855c" stroke-width="3"/><path d="M76,28 Q80,6 104,12 Q118,18 114,32 Q100,18 76,28 Z" fill="#451a03"/><circle cx="92" cy="32" r="3" fill="#1e293b"/><circle cx="105" cy="32" r="3" fill="#1e293b"/><path d="M86,54 L72,92" stroke="#ef4444" stroke-width="22" stroke-linecap="round"/><g fill="none" stroke="#c2855c" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"><path d="M84,62 L110,76 L126,62 M82,62 L58,60 L48,78"/></g><g fill="none" stroke="#1d4ed8" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"><path d="M72,94 L102,108 L96,136 M70,94 L52,118 L24,114"/></g><path d="M14,52 H40 M8,70 H32 M18,88 H38" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
    `, '#fef9c3'),
    lake: wrap(`
      <path d="M10,70 L52,28 L86,70 Z M70,70 L112,36 L150,70 Z" fill="#86efac" stroke="#15803d" stroke-width="3"/><ellipse cx="80" cy="108" rx="72" ry="40" fill="#38bdf8" stroke="#0369a1" stroke-width="4"/><g fill="none" stroke="#e0f2fe" stroke-width="4" stroke-linecap="round"><path d="M40,98 q10,-8 20,0 t20,0 M76,122 q10,-8 20,0 t20,0"/></g><circle cx="132" cy="24" r="13" fill="#fde047"/>
    `, '#f0f9ff'),
    leaf: wrap(`
      <ellipse cx="80" cy="142" rx="46" ry="7" fill="#cbd5e1" opacity="0.6"/><path d="M38,122 C18,58 70,18 136,22 C140,94 96,138 38,122 Z" fill="#22c55e" stroke="#15803d" stroke-width="4" stroke-linejoin="round"/><path d="M26,138 Q70,96 116,44 M62,100 L62,68 M82,80 L84,50 M66,96 L100,96 M86,76 L114,72" fill="none" stroke="#dcfce7" stroke-width="4" stroke-linecap="round"/>
    `, '#f0fdf4'),
    lemons: wrap(`
      <ellipse cx="80" cy="142" rx="58" ry="7" fill="#cbd5e1" opacity="0.6"/><g transform="rotate(-12 54 104)"><ellipse cx="54" cy="104" rx="34" ry="25" fill="#fde047" stroke="#ca8a04" stroke-width="3.5"/><path d="M87,104 h7 M21,104 h-7" stroke="#ca8a04" stroke-width="6" stroke-linecap="round"/></g><g transform="rotate(14 108 108)"><ellipse cx="108" cy="108" rx="34" ry="25" fill="#fde047" stroke="#ca8a04" stroke-width="3.5"/><path d="M141,108 h7 M75,108 h-7" stroke="#ca8a04" stroke-width="6" stroke-linecap="round"/></g><g transform="rotate(-20 82 62)"><ellipse cx="82" cy="62" rx="34" ry="25" fill="#fde047" stroke="#ca8a04" stroke-width="3.5"/><path d="M115,62 h7 M49,62 h-7" stroke="#ca8a04" stroke-width="6" stroke-linecap="round"/></g><path d="M92,40 Q112,20 128,34 Q112,50 92,40 Z" fill="#22c55e" stroke="#15803d" stroke-width="3"/>
    `, '#fefce8'),
    lucy: wrap(`
      <ellipse cx="80" cy="148" rx="36" ry="7" fill="#cbd5e1" opacity="0.6"/><path d="M44,56 Q14,78 24,110 Q44,110 50,82 Z M116,56 Q146,78 136,110 Q116,110 110,82 Z" fill="#facc15" stroke="#ca8a04" stroke-width="2.5"/><path d="M48,146 L54,104 Q80,94 106,104 L112,146 Z" fill="#a855f7" stroke="#7e22ce" stroke-width="3.5"/><rect x="72" y="88" width="16" height="14" fill="#fde2c4"/><circle cx="80" cy="62" r="32" fill="#fde2c4" stroke="#c2855c" stroke-width="3"/><path d="M48,58 Q50,28 80,28 Q110,28 112,58 Q96,42 80,44 Q64,42 48,58 Z" fill="#facc15" stroke="#ca8a04" stroke-width="2.5"/><circle cx="68" cy="66" r="4" fill="#1e293b"/><circle cx="92" cy="66" r="4" fill="#1e293b"/><path d="M70,76 Q80,85 90,76" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/><circle cx="80" cy="128" r="13" fill="#ffffff" stroke="#1e293b" stroke-width="2"/><text x="80" y="134" text-anchor="middle" font-size="17" font-weight="900" fill="#1e293b">L</text>
    `, '#faf5ff'),
    bananas: wrap(`
      <ellipse cx="80" cy="142" rx="52" ry="7" fill="#cbd5e1" opacity="0.6"/><path d="M42,38 C52,86 98,108 136,84 C108,86 74,68 58,32 Z" fill="#fde047" stroke="#a16207" stroke-width="3.5" stroke-linejoin="round"/><path d="M34,56 C44,104 90,126 128,102 C100,104 66,86 50,50 Z" fill="#fde047" stroke="#a16207" stroke-width="3.5" stroke-linejoin="round"/><path d="M26,74 C36,122 82,144 120,120 C92,122 58,104 42,68 Z" fill="#fde047" stroke="#a16207" stroke-width="3.5" stroke-linejoin="round"/><path d="M36,40 L50,34" stroke="#78350f" stroke-width="9" stroke-linecap="round"/>
    `, '#fffbeb'),
    noodles: wrap(`
      <ellipse cx="80" cy="142" rx="56" ry="7" fill="#cbd5e1" opacity="0.6"/><g fill="none" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"><path d="M34,78 q10,-26 22,0 t22,0 t22,0 t24,0 M44,68 q10,-22 20,0 t20,0 t20,0"/></g><path d="M20,80 H140 C138,122 112,140 80,140 C48,140 22,122 20,80 Z" fill="#ef4444" stroke="#991b1b" stroke-width="4"/><path d="M26,96 H134" stroke="#fecaca" stroke-width="6"/><path d="M98,14 L76,76 M120,20 L90,78" stroke="#92400e" stroke-width="6" stroke-linecap="round"/>
    `, '#fff7ed'),
    nuts: wrap(`
      <ellipse cx="80" cy="142" rx="58" ry="7" fill="#cbd5e1" opacity="0.6"/><g transform="rotate(-28 48 100)"><path d="M48,76 C70,86 70,124 48,124 C26,124 26,86 48,76 Z" fill="#d97706" stroke="#78350f" stroke-width="3.5"/><path d="M48,86 V114" stroke="#fde68a" stroke-width="3" stroke-linecap="round"/></g><g transform="rotate(26 112 102)"><path d="M112,78 C134,88 134,126 112,126 C90,126 90,88 112,78 Z" fill="#d97706" stroke="#78350f" stroke-width="3.5"/><path d="M112,88 V116" stroke="#fde68a" stroke-width="3" stroke-linecap="round"/></g><g transform="rotate(4 80 66)"><path d="M80,42 C102,52 102,90 80,90 C58,90 58,52 80,42 Z" fill="#d97706" stroke="#78350f" stroke-width="3.5"/><path d="M80,52 V80" stroke="#fde68a" stroke-width="3" stroke-linecap="round"/></g><g transform="rotate(70 80 116)"><path d="M80,92 C102,102 102,140 80,140 C58,140 58,102 80,92 Z" fill="#d97706" stroke="#78350f" stroke-width="3.5"/><path d="M80,102 V130" stroke="#fde68a" stroke-width="3" stroke-linecap="round"/></g>
    `, '#fefce8'),
    nick: wrap(`
      <ellipse cx="80" cy="148" rx="36" ry="7" fill="#cbd5e1" opacity="0.6"/><path d="M48,146 L54,104 Q80,94 106,104 L112,146 Z" fill="#22c55e" stroke="#15803d" stroke-width="3.5"/><rect x="72" y="88" width="16" height="14" fill="#fde2c4"/><circle cx="80" cy="62" r="32" fill="#fde2c4" stroke="#c2855c" stroke-width="3"/><path d="M48,58 L46,34 L60,40 L66,22 L78,36 L90,20 L96,38 L112,30 L112,58 Q94,44 80,46 Q62,44 48,58 Z" fill="#111827"/><circle cx="68" cy="66" r="4" fill="#1e293b"/><circle cx="92" cy="66" r="4" fill="#1e293b"/><path d="M70,76 Q80,85 90,76" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/><g fill="none" stroke="#1d4ed8" stroke-width="3"><circle cx="68" cy="66" r="10"/><circle cx="92" cy="66" r="10"/><path d="M78,66 h4"/></g><circle cx="80" cy="128" r="13" fill="#ffffff" stroke="#1e293b" stroke-width="2"/><text x="80" y="134" text-anchor="middle" font-size="17" font-weight="900" fill="#1e293b">N</text>
    `, '#f0fdf4'),
    teddy_bear: wrap(`
      <ellipse cx="80" cy="148" rx="52" ry="7" fill="#cbd5e1" opacity="0.6"/><g fill="#b45309" stroke="#78350f" stroke-width="3.5"><circle cx="48" cy="30" r="17"/><circle cx="112" cy="30" r="17"/><ellipse cx="80" cy="112" rx="38" ry="33"/><circle cx="42" cy="100" r="15"/><circle cx="118" cy="100" r="15"/><circle cx="54" cy="136" r="17"/><circle cx="106" cy="136" r="17"/><circle cx="80" cy="56" r="37"/></g><circle cx="48" cy="30" r="8" fill="#fcd9b6"/><circle cx="112" cy="30" r="8" fill="#fcd9b6"/><ellipse cx="80" cy="70" rx="19" ry="15" fill="#fcd9b6"/><ellipse cx="80" cy="118" rx="21" ry="19" fill="#fcd9b6"/><circle cx="66" cy="48" r="4.5" fill="#1e293b"/><circle cx="94" cy="48" r="4.5" fill="#1e293b"/><ellipse cx="80" cy="64" rx="7" ry="5" fill="#1e293b"/><path d="M72,73 Q80,82 88,73" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
    `, '#fdf4ff'),
    tiger: wrap(`
      <ellipse cx="80" cy="142" rx="46" ry="7" fill="#cbd5e1" opacity="0.6"/><g fill="#f97316" stroke="#9a3412" stroke-width="3.5"><circle cx="42" cy="40" r="18"/><circle cx="118" cy="40" r="18"/><circle cx="80" cy="82" r="54"/></g><circle cx="42" cy="40" r="8" fill="#fed7aa"/><circle cx="118" cy="40" r="8" fill="#fed7aa"/><ellipse cx="80" cy="104" rx="30" ry="24" fill="#ffffff"/><g stroke="#1e293b" stroke-width="6" stroke-linecap="round"><path d="M80,32 v18 M66,34 l5,14 M94,34 l-5,14 M28,72 l18,5 M28,92 l18,-2 M132,72 l-18,5 M132,92 l-18,-2"/></g><circle cx="61" cy="74" r="6" fill="#1e293b"/><circle cx="99" cy="74" r="6" fill="#1e293b"/><path d="M72,92 H88 L80,101 Z" fill="#1e293b"/><path d="M64,106 Q72,115 80,106" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/><path d="M80,106 Q88,115 96,106" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
    `, '#fff7ed'),
    top: wrap(`
      <ellipse cx="80" cy="146" rx="34" ry="7" fill="#cbd5e1" opacity="0.6"/><rect x="73" y="16" width="14" height="30" rx="6" fill="#b45309"/><path d="M30,66 Q30,42 80,42 Q130,42 130,66 L86,132 Q80,142 74,132 Z" fill="#6366f1" stroke="#3730a3" stroke-width="4" stroke-linejoin="round"/><path d="M36,76 Q80,94 124,76" fill="none" stroke="#fde047" stroke-width="10"/><path d="M52,100 Q80,112 108,100" fill="none" stroke="#f472b6" stroke-width="8"/><path d="M14,118 q12,14 30,16 M146,118 q-12,14 -30,16" fill="none" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
    `, '#eef2ff'),
    turtle: wrap(`
      <ellipse cx="80" cy="134" rx="62" ry="7" fill="#cbd5e1" opacity="0.6"/><g fill="#4ade80" stroke="#15803d" stroke-width="3.5"><ellipse cx="46" cy="118" rx="14" ry="12"/><ellipse cx="104" cy="118" rx="14" ry="12"/><circle cx="132" cy="80" r="21"/></g><path d="M20,112 C20,38 126,38 126,112 Z" fill="#15803d" stroke="#14532d" stroke-width="4" stroke-linejoin="round"/><g fill="#86efac" stroke="#14532d" stroke-width="2.5"><path d="M58,70 L88,70 L96,90 L73,104 L50,90 Z"/><path d="M36,100 L50,90 M96,90 L112,100 M73,104 V112 M58,70 L50,58 M88,70 L96,58" fill="none"/></g><circle cx="130" cy="74" r="3.5" fill="#1e293b"/><circle cx="144" cy="74" r="3.5" fill="#1e293b"/><path d="M130,86 Q137,95 144,86" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
    `, '#f0fdf4'),
    face: wrap(`
      <ellipse cx="80" cy="142" rx="46" ry="7" fill="#cbd5e1" opacity="0.6"/><circle cx="34" cy="80" r="11" fill="#fde2c4" stroke="#c2855c" stroke-width="3"/><circle cx="126" cy="80" r="11" fill="#fde2c4" stroke="#c2855c" stroke-width="3"/><circle cx="80" cy="78" r="50" fill="#fde2c4" stroke="#c2855c" stroke-width="3"/><path d="M32,66 Q34,22 80,24 Q126,22 128,66 Q106,42 80,46 Q54,42 32,66 Z" fill="#78350f"/><circle cx="62" cy="76" r="6" fill="#1e293b"/><circle cx="98" cy="76" r="6" fill="#1e293b"/><path d="M80,82 q-6,14 4,14" fill="none" stroke="#c2855c" stroke-width="3" stroke-linecap="round"/><path d="M62,104 Q80,113 98,104" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="96" r="8" fill="#fb7185" opacity="0.55"/><circle cx="110" cy="96" r="8" fill="#fb7185" opacity="0.55"/>
    `, '#fff1f2'),
    father: wrap(`
      <ellipse cx="80" cy="148" rx="36" ry="7" fill="#cbd5e1" opacity="0.6"/><path d="M48,146 L54,104 Q80,94 106,104 L112,146 Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="3.5"/><rect x="72" y="88" width="16" height="14" fill="#fde2c4"/><circle cx="80" cy="62" r="32" fill="#fde2c4" stroke="#c2855c" stroke-width="3"/><path d="M48,58 Q46,26 80,28 Q114,26 112,58 Q106,40 92,40 Q72,48 48,58 Z" fill="#1f2937"/><circle cx="68" cy="66" r="4" fill="#1e293b"/><circle cx="92" cy="66" r="4" fill="#1e293b"/><path d="M70,76 Q80,85 90,76" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/><path d="M66,75 Q80,68 94,75" fill="none" stroke="#1f2937" stroke-width="5" stroke-linecap="round"/><path d="M80,104 L72,114 L80,142 L88,114 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
    `, '#eff6ff'),
    foot: wrap(`
      <ellipse cx="80" cy="142" rx="52" ry="7" fill="#cbd5e1" opacity="0.6"/><path d="M58,16 H96 V84 C96,96 140,104 140,122 C140,138 112,140 84,138 C56,140 44,128 48,108 C54,86 60,70 58,16 Z" fill="#fde2c4" stroke="#c2855c" stroke-width="3" stroke-linejoin="round"/><path d="M118,136 q2,-10 -6,-12 M130,132 q2,-8 -6,-12 M104,138 q2,-10 -6,-12" fill="none" stroke="#c2855c" stroke-width="3" stroke-linecap="round"/><path d="M20,66 L44,104 M26,102 L45,106 L48,86" fill="none" stroke="#ef4444" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    `, '#fff7ed'),
    football: wrap(`
      <rect x="0" y="118" width="160" height="42" fill="#4ade80"/><path d="M14,118 V46 H146 V118" fill="none" stroke="#ffffff" stroke-width="7"/><g stroke="#cbd5e1" stroke-width="1.5"><path d="M38,48 V118 M62,48 V118 M86,48 V118 M110,48 V118 M14,72 H146 M14,96 H146"/></g><circle cx="80" cy="102" r="36" fill="#ffffff" stroke="#1e293b" stroke-width="4"/><polygon points="80.0,89.0 92.4,98.0 87.6,112.5 72.4,112.5 67.6,98.0" fill="#1e293b"/><polygon points="60.0,77.1 63.8,85.7 56.8,92.0 48.7,87.3 50.6,78.1" fill="#1e293b"/><polygon points="111.1,80.9 111.8,90.2 103.1,93.8 97.0,86.6 102.0,78.6" fill="#1e293b"/><polygon points="65.4,120.1 71.9,126.9 67.5,135.2 58.2,133.6 56.9,124.2" fill="#1e293b"/><polygon points="106.9,122.0 105.9,131.4 96.7,133.3 92.0,125.2 98.3,118.2" fill="#1e293b"/>
    `, '#e0f2fe'),
    washing: wrap(`
      <ellipse cx="80" cy="142" rx="58" ry="7" fill="#cbd5e1" opacity="0.6"/><path d="M26,92 H134 L120,138 H40 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="4" stroke-linejoin="round"/><path d="M48,88 Q62,62 80,82 Q96,60 116,88 Z" fill="#f472b6" stroke="#be185d" stroke-width="3"/><g fill="#fde2c4" stroke="#c2855c" stroke-width="3"><path d="M20,40 L56,76 L66,68 L34,30 Z M140,40 L104,76 L94,68 L126,30 Z"/></g><g fill="#ffffff" stroke="#7dd3fc" stroke-width="2.5"><circle cx="46" cy="90" r="11"/><circle cx="66" cy="94" r="9"/><circle cx="92" cy="92" r="12"/><circle cx="114" cy="90" r="9"/><circle cx="80" cy="42" r="8"/><circle cx="68" cy="22" r="5"/><circle cx="98" cy="24" r="6"/></g>
    `, '#ecfeff'),
    water: wrap(`
      <ellipse cx="80" cy="146" rx="40" ry="7" fill="#cbd5e1" opacity="0.6"/><path d="M44,34 H116 L106,136 Q105,142 98,142 H62 Q55,142 54,136 Z" fill="#f8fafc" stroke="#64748b" stroke-width="4"/><path d="M50,66 q15,-10 30,0 t30,0 L104,134 H56 Z" fill="#38bdf8"/><path d="M60,80 L66,122" stroke="#e0f2fe" stroke-width="6" stroke-linecap="round"/><path d="M132,34 C132,34 118,54 118,64 C118,82 146,82 146,64 C146,54 132,34 132,34 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="3"/>
    `, '#f0f9ff'),
    window: wrap(`
      <rect x="24" y="22" width="112" height="112" rx="8" fill="#92400e" stroke="#451a03" stroke-width="4"/><rect x="34" y="32" width="92" height="92" fill="#bae6fd"/><circle cx="104" cy="54" r="12" fill="#fde047"/><path d="M34,104 Q60,80 84,102 Q104,88 126,104 V124 H34 Z" fill="#4ade80"/><path d="M80,32 V124 M34,78 H126" stroke="#92400e" stroke-width="7"/><rect x="16" y="132" width="128" height="12" rx="5" fill="#d97706" stroke="#78350f" stroke-width="3"/>
    `, '#fff7ed'),
    wendy: wrap(`
      <ellipse cx="80" cy="148" rx="36" ry="7" fill="#cbd5e1" opacity="0.6"/><path d="M42,60 C40,16 120,16 118,60 L122,92 Q108,100 102,86 H58 Q52,100 38,92 Z" fill="#dc2626"/><path d="M48,146 L54,104 Q80,94 106,104 L112,146 Z" fill="#f97316" stroke="#c2410c" stroke-width="3.5"/><rect x="72" y="88" width="16" height="14" fill="#fde2c4"/><circle cx="80" cy="62" r="32" fill="#fde2c4" stroke="#c2855c" stroke-width="3"/><path d="M48,56 Q52,30 80,30 Q108,30 112,56 H48 Z" fill="#dc2626"/><circle cx="68" cy="66" r="4" fill="#1e293b"/><circle cx="92" cy="66" r="4" fill="#1e293b"/><path d="M70,76 Q80,85 90,76" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/><circle cx="80" cy="128" r="13" fill="#ffffff" stroke="#1e293b" stroke-width="2"/><text x="80" y="134" text-anchor="middle" font-size="17" font-weight="900" fill="#1e293b">W</text>
    `, '#fff7ed')
  });

  // Hình đếm số lượng cho mẫu "How many …?": xếp n bản của một hình có sẵn
  const COUNT_LAYOUT = {
    2: { size: 74, at: [[4, 43], [82, 43]] },
    3: { size: 74, at: [[4, 4], [82, 4], [43, 82]] },
    4: { size: 74, at: [[4, 4], [82, 4], [4, 82], [82, 82]] },
    6: { size: 50, at: [[2, 27], [55, 27], [108, 27], [2, 83], [55, 83], [108, 83]] }
  };
  [['clock', 2], ['lock', 4], ['mop', 3], ['pot', 2], ['window', 6]].forEach(([id, n]) => {
    const { size, at } = COUNT_LAYOUT[n];
    ILLUSTRATIONS[`${id}_x${n}`] = wrap(at.map(([x, y]) =>
      ILLUSTRATIONS[id].replace('<svg ', `<svg x="${x}" y="${y}" width="${size}" height="${size}" `)).join(''), '#f8fafc');
  });

  function getIllustration(id) {
    return ILLUSTRATIONS[id] || ILLUSTRATIONS.ball;
  }

  // Mascot "Bé Mây" with expressive moods
  function getMascot(mood) {
    let eyes = `
      <circle cx="62" cy="78" r="5.5" fill="#1e293b"/>
      <circle cx="98" cy="78" r="5.5" fill="#1e293b"/>
      <circle cx="64" cy="76" r="2" fill="#ffffff"/>
      <circle cx="100" cy="76" r="2" fill="#ffffff"/>
    `;
    let mouth = `<path d="M70,90 Q80,100 90,90" fill="none" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>`;
    let extra = '';

    if (mood === 'happy' || mood === 'cheering') {
      eyes = `
        <path d="M54,80 Q62,70 70,80" fill="none" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M90,80 Q98,70 106,80" fill="none" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round"/>
      `;
      mouth = `<path d="M68,88 Q80,106 92,88 Z" fill="#fb7185" stroke="#1e293b" stroke-width="3" stroke-linejoin="round"/>`;
      if (mood === 'cheering') {
        extra = `
          <text x="20" y="42" font-size="22" fill="#f59e0b">✦</text>
          <text x="122" y="40" font-size="20" fill="#ec4899">✦</text>
          <polygon points="80,10 85,22 98,22 87,30 91,42 80,35 69,42 73,30 62,22 75,22" fill="#fbbf24" stroke="#d97706" stroke-width="2"/>
        `;
      }
    } else if (mood === 'oops') {
      eyes = `
        <circle cx="62" cy="78" r="5" fill="#1e293b"/>
        <circle cx="98" cy="78" r="5" fill="#1e293b"/>
        <path d="M54,68 L68,72 M106,68 L92,72" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
      `;
      mouth = `<path d="M72,96 Q80,90 88,96" fill="none" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>`;
    } else if (mood === 'thinking') {
      mouth = `<circle cx="80" cy="94" r="5" fill="none" stroke="#1e293b" stroke-width="3.5"/>`;
      extra = `<text x="118" y="44" font-family="Baloo 2, sans-serif" font-weight="800" font-size="26" fill="#0284c7">?</text>`;
    }

    return `<svg viewBox="0 0 160 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bé Mây">
      <defs>
        <linearGradient id="cloudGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#e0f2fe"/>
        </linearGradient>
      </defs>
      ${extra}
      <path d="M40,114 C20,114 10,98 14,82 C16,70 26,62 38,62 C40,42 58,28 80,28 C102,28 120,42 122,62 C134,62 144,72 146,84 C148,100 136,114 118,114 Z" fill="url(#cloudGrad)" stroke="#38bdf8" stroke-width="5" stroke-linejoin="round"/>
      <!-- Rosy cheeks -->
      <ellipse cx="48" cy="88" rx="9" ry="5.5" fill="#fda4af" opacity="0.72"/>
      <ellipse cx="112" cy="88" rx="9" ry="5.5" fill="#fda4af" opacity="0.72"/>
      ${eyes}
      ${mouth}
    </svg>`;
  }

  function getStickerSvg(icon, color) {
    const glyphs = {
      cloud: `<path d="M24,62 C14,62 10,54 12,46 C13,40 18,36 24,36 C26,24 36,18 46,18 C57,18 66,26 67,38 C74,38 79,44 79,50 C79,57 73,62 66,62 Z" fill="#ffffff" stroke="${color}" stroke-width="4"/><circle cx="38" cy="48" r="2.5" fill="#334155"/><circle cx="52" cy="48" r="2.5" fill="#334155"/>`,
      star: `<polygon points="45,10 55,32 79,34 61,50 66,74 45,62 24,74 29,50 11,34 35,32" fill="${color}" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>`,
      sun: `<circle cx="45" cy="45" r="20" fill="${color}" stroke="#b45309" stroke-width="3"/><g stroke="${color}" stroke-width="5" stroke-linecap="round"><line x1="45" y1="8" x2="45" y2="18"/><line x1="45" y1="72" x2="45" y2="82"/><line x1="8" y1="45" x2="18" y2="45"/><line x1="72" y1="45" x2="82" y2="45"/><line x1="19" y1="19" x2="26" y2="26"/><line x1="64" y1="64" x2="71" y2="71"/><line x1="71" y1="19" x2="64" y2="26"/><line x1="26" y1="64" x2="19" y2="71"/></g>`,
      rainbow: `<path d="M12,64 A33,33 0 0 1 78,64" fill="none" stroke="#ef4444" stroke-width="6"/><path d="M19,64 A26,26 0 0 1 71,64" fill="none" stroke="#fbbf24" stroke-width="6"/><path d="M26,64 A19,19 0 0 1 64,64" fill="none" stroke="#22c55e" stroke-width="6"/><path d="M33,64 A12,12 0 0 1 57,64" fill="none" stroke="#3b82f6" stroke-width="6"/>`,
      crown: `<polygon points="14,62 18,24 34,42 45,16 56,42 72,24 76,62" fill="#fbbf24" stroke="#b45309" stroke-width="3.5" stroke-linejoin="round"/><rect x="14" y="60" width="62" height="10" rx="4" fill="${color}"/>`,
      headphones: `<path d="M20,50 A25,25 0 0 1 70,50" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round"/><rect x="14" y="44" width="14" height="26" rx="6" fill="#0e7490"/><rect x="62" y="44" width="14" height="26" rx="6" fill="#0e7490"/>`,
      target: `<circle cx="45" cy="45" r="32" fill="#fce7f3" stroke="${color}" stroke-width="5"/><circle cx="45" cy="45" r="20" fill="#ffffff" stroke="${color}" stroke-width="5"/><circle cx="45" cy="45" r="8" fill="${color}"/>`,
      heart: `<path d="M45,74 C16,54 14,24 32,20 C40,18 45,25 45,30 C45,25 50,18 58,20 C76,24 74,54 45,74 Z" fill="#f43f5e" stroke="#9f1239" stroke-width="3"/>`,
      sparkle: `<path d="M45,10 Q48,38 78,45 Q48,52 45,80 Q42,52 12,45 Q42,38 45,10 Z" fill="${color}" stroke="#be123c" stroke-width="3"/>`,
      pencil: `<g transform="rotate(-40 45 45)"><rect x="18" y="36" width="42" height="18" rx="4" fill="${color}" stroke="#1e3a8a" stroke-width="3"/><polygon points="60,36 78,45 60,54" fill="#fde68a" stroke="#1e3a8a" stroke-width="3"/></g>`,
      rocket: `<path d="M45,10 C60,26 62,50 56,64 L34,64 C28,50 30,26 45,10 Z" fill="${color}" stroke="#065f46" stroke-width="3.5"/><circle cx="45" cy="36" r="8" fill="#e0f2fe" stroke="#065f46" stroke-width="2.5"/><path d="M34,54 L22,68 L34,64 M56,54 L68,68 L56,64" fill="#f59e0b" stroke="#b45309" stroke-width="2.5"/>`,
      trophy: `<path d="M24,18 H66 V36 C66,52 56,58 45,58 C34,58 24,52 24,36 Z" fill="#fbbf24" stroke="#b45309" stroke-width="3.5"/><path d="M24,26 H12 C12,40 20,44 26,42 M66,26 H78 C78,40 70,44 64,42" fill="none" stroke="#d97706" stroke-width="4"/><rect x="40" y="58" width="10" height="12" fill="#d97706"/><rect x="28" y="68" width="34" height="10" rx="4" fill="#b45309"/>`
    };
    return `<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">${glyphs[icon] || glyphs.star}</svg>`;
  }

  // 9 minh họa động cho thẻ hoạt động (class .svg-* định nghĩa trong styles.css)
  const ACTIVITY_ART = {
    flashcard: `<svg viewBox="0 0 120 76" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <g class="svg-card-fan">
        <rect x="20" y="14" width="38" height="48" rx="8" fill="#dbeafe" stroke="#3b82f6" stroke-width="2.5"/>
        <text x="39" y="45" text-anchor="middle" font-size="18" font-weight="900" fill="#1d4ed8">Aa</text>
      </g>
      <rect x="44" y="10" width="44" height="54" rx="9" fill="#ffffff" stroke="#2563eb" stroke-width="3"/>
      <circle cx="66" cy="30" r="11" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
      <rect x="57" y="29" width="18" height="8" rx="2" fill="#f9a8d4"/>
      <rect x="53" y="48" width="26" height="6" rx="3" fill="#3b82f6"/>
      <path d="M95 28 Q101 34 95 40" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round" class="svg-wave"/>
      <path d="M101 23 Q110 34 101 45" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" class="svg-wave-d2"/>
    </svg>`,
    'listen-tick': `<svg viewBox="0 0 120 76" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <circle cx="24" cy="38" r="14" fill="#0ea5e9"/>
      <path d="M19 34 L24 34 L29 29 L29 47 L24 42 L19 42 Z" fill="#fff"/>
      <path d="M41 31 Q46 38 41 45" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round" class="svg-wave"/>
      <path d="M47 25 Q54 38 47 51" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" class="svg-wave-d2"/>
      <rect x="60" y="10" width="24" height="54" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
      <text x="72" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#15803d">A</text>
      <circle cx="72" cy="45" r="9" fill="#22c55e" class="svg-ring-pop"/>
      <path d="M68 45 L71 48 L77 41" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="svg-ring-pop"/>
      <rect x="90" y="10" width="24" height="54" rx="7" fill="#fff" stroke="#94a3b8" stroke-width="2"/>
      <text x="102" y="26" text-anchor="middle" font-size="11" font-weight="900" fill="#64748b">B</text>
      <circle cx="102" cy="45" r="8" fill="#fde68a"/>
    </svg>`,
    'listen-circle': `<svg viewBox="0 0 120 76" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <circle cx="24" cy="40" r="15" fill="#fff" stroke="#c4b5fd" stroke-width="2.5"/>
      <text x="24" y="46" text-anchor="middle" font-size="18" font-weight="900" fill="#7c3aed">a</text>
      <circle cx="60" cy="38" r="17" fill="#ede9fe" stroke="#7c3aed" stroke-width="3"/>
      <circle cx="60" cy="38" r="22" fill="none" stroke="#db2777" stroke-width="3" stroke-dasharray="5 3" class="svg-ring-pop"/>
      <text x="60" y="45" text-anchor="middle" font-size="21" font-weight="900" fill="#5b21b6">b</text>
      <circle cx="96" cy="40" r="15" fill="#fff" stroke="#c4b5fd" stroke-width="2.5"/>
      <text x="96" y="46" text-anchor="middle" font-size="18" font-weight="900" fill="#7c3aed">c</text>
    </svg>`,
    'listen-tf': `<svg viewBox="0 0 120 76" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <rect x="12" y="12" width="44" height="52" rx="10" fill="#fff" stroke="#5eead4" stroke-width="2.5"/>
      <circle cx="34" cy="32" r="11" fill="#fbbf24"/>
      <path d="M24 52 L44 52" stroke="#0d9488" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M60 22 Q65 28 60 34" fill="none" stroke="#0d9488" stroke-width="3" stroke-linecap="round" class="svg-wave"/>
      <rect x="74" y="12" width="34" height="23" rx="8" fill="#16a34a" class="svg-ring-pop"/>
      <path d="M85 24 L89 28 L97 19" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="74" y="41" width="34" height="23" rx="8" fill="#ffe4e6" stroke="#fb7185" stroke-width="2"/>
      <path d="M86 48 L96 58 M96 48 L86 58" stroke="#e11d48" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
    'read-circle': `<svg viewBox="0 0 120 76" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <circle cx="28" cy="38" r="18" fill="#fff" stroke="#334155" stroke-width="3"/>
      <polygon points="28,28 36,34 33,44 23,44 20,34" fill="#334155"/>
      <rect x="58" y="13" width="52" height="22" rx="8" fill="#fce7f3" stroke="#ec4899" stroke-width="2.5"/>
      <circle cx="69" cy="24" r="7" fill="none" stroke="#db2777" stroke-width="2.5" class="svg-ring-pop"/>
      <text x="69" y="28" text-anchor="middle" font-size="11" font-weight="900" fill="#be185d">a</text>
      <text x="91" y="28" text-anchor="middle" font-size="12" font-weight="900" fill="#1e293b">ball</text>
      <rect x="58" y="41" width="52" height="22" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>
      <text x="69" y="56" text-anchor="middle" font-size="11" font-weight="900" fill="#64748b">b</text>
      <text x="91" y="56" text-anchor="middle" font-size="12" font-weight="900" fill="#64748b">bell</text>
    </svg>`,
    'read-match': `<svg viewBox="0 0 120 76" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <rect x="8" y="13" width="34" height="20" rx="6" fill="#fff" stroke="#fbbf24" stroke-width="2.5"/>
      <text x="25" y="27" text-anchor="middle" font-size="10" font-weight="900" fill="#78350f">cake</text>
      <rect x="8" y="43" width="34" height="20" rx="6" fill="#fff" stroke="#60a5fa" stroke-width="2.5"/>
      <text x="25" y="57" text-anchor="middle" font-size="10" font-weight="900" fill="#1e3a8a">car</text>
      <path d="M42 23 C60 23, 60 53, 78 53" fill="none" stroke="#ec4899" stroke-width="3.5" stroke-linecap="round" class="svg-dash-line"/>
      <path d="M42 53 C60 53, 60 23, 78 23" fill="none" stroke="#3b82f6" stroke-width="3.5" stroke-linecap="round" class="svg-dash-line-2"/>
      <rect x="78" y="11" width="34" height="24" rx="7" fill="#dbeafe" stroke="#3b82f6" stroke-width="2"/>
      <rect x="85" y="20" width="20" height="8" rx="3" fill="#ef4444"/>
      <rect x="78" y="41" width="34" height="24" rx="7" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
      <rect x="86" y="49" width="18" height="10" rx="2" fill="#f9a8d4"/>
    </svg>`,
    'missing-letter': `<svg viewBox="0 0 120 76" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <rect x="14" y="26" width="26" height="32" rx="8" fill="#fff" stroke="#fda4af" stroke-width="2.5"/>
      <text x="27" y="49" text-anchor="middle" font-size="22" font-weight="900" fill="#1e293b">c</text>
      <rect x="47" y="26" width="26" height="32" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="2.5" stroke-dasharray="4 3"/>
      <g class="svg-float-tile">
        <rect x="50" y="12" width="20" height="22" rx="6" fill="#0ea5e9" stroke="#0369a1" stroke-width="2"/>
        <text x="60" y="28" text-anchor="middle" font-size="15" font-weight="900" fill="#fff">a</text>
      </g>
      <rect x="80" y="26" width="26" height="32" rx="8" fill="#fff" stroke="#fda4af" stroke-width="2.5"/>
      <text x="93" y="49" text-anchor="middle" font-size="22" font-weight="900" fill="#1e293b">t</text>
    </svg>`,
    'read-tf': `<svg viewBox="0 0 120 76" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <rect x="10" y="12" width="44" height="52" rx="10" fill="#fff" stroke="#86efac" stroke-width="2.5"/>
      <circle cx="32" cy="30" r="10" fill="#fbbf24"/>
      <polygon points="24,23 22,15 29,20" fill="#fbbf24"/>
      <polygon points="40,23 42,15 35,20" fill="#fbbf24"/>
      <text x="32" y="56" text-anchor="middle" font-size="12" font-weight="900" fill="#15803d">cat</text>
      <circle cx="84" cy="28" r="14" fill="#22c55e" class="svg-ring-pop"/>
      <path d="M78 28 L82 32 L90 23" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="84" cy="54" r="11" fill="#ffe4e6" stroke="#fb7185" stroke-width="2"/>
      <path d="M80 50 L88 58 M88 50 L80 58" stroke="#e11d48" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
    'word-bank': `<svg viewBox="0 0 120 76" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <rect x="12" y="8" width="96" height="24" rx="8" fill="#dbeafe" stroke="#60a5fa" stroke-width="2"/>
      <g class="svg-drop-word">
        <rect x="20" y="12" width="36" height="16" rx="5" fill="#2563eb"/>
        <text x="38" y="23" text-anchor="middle" font-size="9" font-weight="900" fill="#fff">book</text>
      </g>
      <rect x="64" y="12" width="36" height="16" rx="5" fill="#fff" stroke="#60a5fa" stroke-width="1.5"/>
      <text x="82" y="23" text-anchor="middle" font-size="9" font-weight="900" fill="#1d4ed8">ball</text>
      <rect x="12" y="42" width="96" height="26" rx="8" fill="#fff" stroke="#93c5fd" stroke-width="2"/>
      <text x="32" y="59" text-anchor="middle" font-size="10" font-weight="900" fill="#334155">It's a</text>
      <rect x="52" y="47" width="42" height="16" rx="5" fill="#eff6ff" stroke="#3b82f6" stroke-width="2" stroke-dasharray="3 2"/>
    </svg>`
  };

  function getActivityArt(key) {
    return ACTIVITY_ART[key] || ACTIVITY_ART.flashcard;
  }

  HCM.ILLUSTRATIONS = ILLUSTRATIONS;
  HCM.getActivityArt = getActivityArt;
  HCM.getIllustration = getIllustration;
  HCM.getMascot = getMascot;
  HCM.getStickerSvg = getStickerSvg;
})();
