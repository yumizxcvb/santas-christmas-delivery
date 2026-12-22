/* =========================================================================
 * 20 個可愛 Q 版「黑色剪影」SVG 圖形（零文字洩漏、輪廓鮮明好辨認！）
 * ========================================================================= */

window.SantaGame = window.SantaGame || {};

window.SantaGame.SILHOUETTES = {
  // 1. Santa Claus (hat with pom-pom, fluffy beard, round belly & boots silhouette)
  santa: `
    <svg viewBox="0 0 120 120" fill="currentColor" aria-hidden="true">
      <circle cx="88" cy="30" r="8"/>
      <path d="M36 42 C38 20, 62 10, 82 28 L76 34 C66 26, 56 27, 56 42 Z"/>
      <rect x="33" y="39" width="48" height="10" rx="5"/>
      <circle cx="57" cy="57" r="15"/>
      <path d="M36 58 C34 80, 44 92, 57 92 C70 92, 80 80, 78 58 C73 66, 65 70, 57 70 C49 70, 41 66, 36 58 Z"/>
      <ellipse cx="57" cy="92" rx="28" ry="19"/>
      <path d="M29 86 L15 76 C11 73, 16 65, 22 68 L37 78 Z"/>
      <path d="M85 86 L99 76 C103 73, 98 65, 92 68 L77 78 Z"/>
      <rect x="38" y="102" width="14" height="11" rx="4"/>
      <rect x="62" y="102" width="14" height="11" rx="4"/>
    </svg>
  `,

  // 2. Christmas Tree (classic tiered pine with star topper & trunk)
  tree: `
    <svg viewBox="0 0 120 120" fill="currentColor" aria-hidden="true">
      <polygon points="60,4 63.5,13 73,13 65.5,18.5 68,28 60,22.5 52,28 54.5,18.5 47,13 56.5,13"/>
      <path d="M60 22 L38 50 L49 50 L28 74 L43 74 L20 99 L100 99 L77 74 L92 74 L71 50 L82 50 Z"/>
      <rect x="51" y="98" width="18" height="16" rx="3"/>
    </svg>
  `,

  // 3. Snowman (3 stacked snowballs, top hat, carrot nose profile, twig arms)
  snowman: `
    <svg viewBox="0 0 120 120" fill="currentColor" aria-hidden="true">
      <rect x="46" y="8" width="28" height="17" rx="3"/>
      <rect x="38" y="22" width="44" height="6" rx="3"/>
      <circle cx="60" cy="40" r="14"/>
      <polygon points="72,38 89,41 72,44"/>
      <circle cx="60" cy="67" r="19"/>
      <circle cx="60" cy="96" r="22"/>
      <path d="M42 62 L18 50 M26 54 L20 42 M26 54 L15 56" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M78 62 L102 50 M94 54 L100 42 M94 54 L105 56" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/>
    </svg>
  `,

  // 4. Reindeer (antlers, snout, prancing body & tiny tail)
  reindeer: `
    <svg viewBox="0 0 120 120" fill="currentColor" aria-hidden="true">
      <path d="M76 34 C82 22, 80 12, 74 8 M80 22 C88 20, 91 14, 92 10 M83 33 C93 26, 98 18, 99 12 M92 24 C99 24, 104 20, 106 16" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/>
      <ellipse cx="86" cy="44" rx="14" ry="10"/>
      <circle cx="101" cy="44" r="4"/>
      <path d="M76 48 L67 66 L54 66 L54 78 L80 68 L82 48 Z"/>
      <ellipse cx="51" cy="76" rx="25" ry="14"/>
      <path d="M27 72 L16 66 C18 75, 22 79, 28 79 Z"/>
      <rect x="31" y="84" width="7" height="27" rx="3.5" transform="rotate(14 34 84)"/>
      <rect x="44" y="86" width="7" height="25" rx="3.5" transform="rotate(-6 47 86)"/>
      <rect x="61" y="85" width="7" height="27" rx="3.5" transform="rotate(-14 64 85)"/>
      <rect x="70" y="82" width="7" height="24" rx="3.5" transform="rotate(-32 73 82)"/>
    </svg>
  `,

  // 5. Sleigh (iconic curved Santa sleigh with front curl & runners)
  sleigh: `
    <svg viewBox="0 0 120 120" fill="currentColor" aria-hidden="true">
      <path d="M18 46 C18 40, 26 38, 30 44 L36 66 C38 74, 46 78, 56 78 L78 78 C84 78, 86 64, 96 60 C102 58, 104 68, 96 76 C91 81, 86 87, 78 87 L36 87 C22 87, 16 74, 18 46 Z"/>
      <path d="M14 98 L90 98 C102 98, 109 90, 107 80 C106 76, 101 76, 100 81 C99 87, 95 91, 88 91 L14 91 C10 91, 10 98, 14 98 Z"/>
      <rect x="32" y="85" width="6" height="10" rx="2"/>
      <rect x="72" y="85" width="6" height="10" rx="2"/>
      <rect x="42" y="54" width="22" height="18" rx="3"/>
      <circle cx="53" cy="50" r="6"/>
    </svg>
  `,

  // 6. Stocking (fluffy top cuff + hanging loop + curved boot heel/toe)
  stocking: `
    <svg viewBox="0 0 120 120" fill="currentColor" aria-hidden="true">
      <path d="M35 12 C28 12, 26 24, 34 26 L44 26 C40 20, 40 12, 35 12 Z"/>
      <rect x="40" y="14" width="44" height="18" rx="8"/>
      <path d="M45 32 L79 32 L79 70 C79 86, 68 96, 52 103 L40 107 C24 112, 16 98, 22 86 C26 78, 36 74, 45 71 Z"/>
    </svg>
  `,

  // 7. Present / Gift Box (square box with crisp lid & big bow loops on top)
  present: `
    <svg viewBox="0 0 120 120" fill="currentColor" aria-hidden="true">
      <path d="M60 34 C46 14, 24 16, 26 30 C28 40, 46 38, 60 36 Z"/>
      <path d="M60 34 C74 14, 96 16, 94 30 C92 40, 74 38, 60 36 Z"/>
      <rect x="20" y="37" width="80" height="18" rx="5"/>
      <rect x="26" y="59" width="29" height="47" rx="4"/>
      <rect x="65" y="59" width="29" height="47" rx="4"/>
    </svg>
  `,

  // 8. Bell (flared Christmas bell with top handle loop & clapper underneath)
  bell: `
    <svg viewBox="0 0 120 120" fill="currentColor" aria-hidden="true">
      <circle cx="60" cy="18" r="9" fill="none" stroke="currentColor" stroke-width="6"/>
      <path d="M60 25 C40 25, 32 45, 30 68 C29 79, 20 86, 17 91 C15 95, 18 98, 24 98 L96 98 C102 98, 105 95, 103 91 C100 86, 91 79, 90 68 C88 45, 80 25, 60 25 Z"/>
      <circle cx="60" cy="102" r="10"/>
    </svg>
  `,

  // 9. Candy Cane (thick J-shaped cane with subtle diagonal cutout gaps so it screams candy cane!)
  candycane: `
    <svg viewBox="0 0 120 120" fill="currentColor" aria-hidden="true">
      <defs>
        <mask id="cane-cut">
          <rect width="120" height="120" fill="white"/>
          <path d="M18 52 L60 12 M44 74 L92 26 M48 96 L88 56 M48 116 L88 76" stroke="black" stroke-width="4.5"/>
        </mask>
      </defs>
      <path mask="url(#cane-cut)" d="M74 104 L74 42 C74 28, 63 22, 53 22 C42 22, 34 30, 34 42" fill="none" stroke="currentColor" stroke-width="20" stroke-linecap="round"/>
    </svg>
  `,

  // 10. Wreath (leafy scalloped donut ring with top bow ribbon)
  wreath: `
    <svg viewBox="0 0 120 120" fill="currentColor" aria-hidden="true">
      <path d="M60 18 C48 2, 28 8, 34 22 C38 30, 50 26, 60 22 Z"/>
      <path d="M60 18 C72 2, 92 8, 86 22 C82 30, 70 26, 60 22 Z"/>
      <path d="M60 22 L48 40 L55 37 L58 24 Z"/>
      <path d="M60 22 L72 40 L65 37 L62 24 Z"/>
      <path fill-rule="evenodd" d="
        M60,24 C84,24 102,42 102,66 C102,90 84,108 60,108 C36,108 18,90 18,66 C18,42 36,24 60,24 Z
        M60,46 C49,46 40,55 40,66 C40,77 49,86 60,86 C71,86 80,77 80,66 C80,55 71,46 60,46 Z"/>
      <circle cx="60" cy="24" r="6"/>
      <circle cx="101" cy="54" r="7"/>
      <circle cx="101" cy="78" r="7"/>
      <circle cx="19" cy="54" r="7"/>
      <circle cx="19" cy="78" r="7"/>
      <circle cx="42" cy="102" r="7"/>
      <circle cx="78" cy="102" r="7"/>
    </svg>
  `,

  // 11. Gingerbread Man (classic plump cookie person with rounded head, arms & legs)
  gingerbread: `
    <svg viewBox="0 0 120 120" fill="currentColor" aria-hidden="true">
      <defs>
        <mask id="gb-cut">
          <rect width="120" height="120" fill="white"/>
          <circle cx="53" cy="28" r="3" fill="black"/>
          <circle cx="67" cy="28" r="3" fill="black"/>
          <path d="M51 37 Q60 44 69 37" fill="none" stroke="black" stroke-width="3" stroke-linecap="round"/>
          <circle cx="60" cy="60" r="3.5" fill="black"/>
          <circle cx="60" cy="74" r="3.5" fill="black"/>
        </mask>
      </defs>
      <g mask="url(#gb-cut)">
        <circle cx="60" cy="30" r="20"/>
        <path d="M22 54 C14 54, 14 70, 24 70 L42 68 L42 84 L32 102 C27 110, 41 117, 47 108 L60 88 L73 108 C79 117, 93 110, 88 102 L78 84 L78 68 L96 70 C106 70, 106 54, 98 54 L76 50 L44 50 Z"/>
      </g>
    </svg>
  `,

  // 12. Snowflake (distinct 6-arm crystal)
  snowflake: `
    <svg viewBox="0 0 120 120" stroke="currentColor" stroke-width="7" stroke-linecap="round" fill="none" aria-hidden="true">
      <line x1="60" y1="10" x2="60" y2="110"/>
      <line x1="16" y1="35" x2="104" y2="85"/>
      <line x1="16" y1="85" x2="104" y2="35"/>
      <path d="M47 22 L60 35 L73 22"/>
      <path d="M47 98 L60 85 L73 98"/>
      <path d="M22 52 L39 48 L36 31"/>
      <path d="M98 68 L81 72 L84 89"/>
      <path d="M36 89 L39 72 L22 68"/>
      <path d="M84 31 L81 48 L98 52"/>
    </svg>
  `,

  // 13. Star (plump cute 5-point Christmas star)
  star: `
    <svg viewBox="0 0 120 120" fill="currentColor" aria-hidden="true">
      <path d="M60 10 L74.5 41.5 L109 45.5 L83.5 69.5 L90.5 104 L60 87 L29.5 104 L36.5 69.5 L11 45.5 L45.5 41.5 Z" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/>
    </svg>
  `,

  // 14. Chimney (angled snowy roof peak + tall brick chimney with smoke puffs!)
  chimney: `
    <svg viewBox="0 0 120 120" fill="currentColor" aria-hidden="true">
      <circle cx="80" cy="18" r="7"/>
      <circle cx="93" cy="13" r="5"/>
      <circle cx="72" cy="30" r="8"/>
      <rect x="58" y="38" width="32" height="10" rx="3"/>
      <rect x="62" y="48" width="24" height="36"/>
      <path d="M10 92 L60 58 L110 92 L110 108 L10 108 Z"/>
    </svg>
  `,

  // 15. Elf (pointy tall hat with bell, big pointy ears, cute tunic & curled shoes)
  elf: `
    <svg viewBox="0 0 120 120" fill="currentColor" aria-hidden="true">
      <circle cx="92" cy="24" r="6"/>
      <path d="M36 42 L56 10 C64 12, 82 14, 90 24 C78 24, 68 32, 74 42 Z"/>
      <circle cx="56" cy="54" r="14"/>
      <polygon points="42,50 26,46 42,60"/>
      <polygon points="70,50 86,46 70,60"/>
      <path d="M36 92 L46 66 L66 66 L76 92 L66 90 L60 98 L54 90 L46 98 Z"/>
      <path d="M38 92 L42 108 L26 108 C22 108, 22 100, 30 98 Z"/>
      <path d="M74 92 L70 108 L86 108 C90 108, 90 100, 82 98 Z"/>
    </svg>
  `,

  // 16. Mitten (chunky winter mitten with fluffy cuff & distinct thumb)
  mitten: `
    <svg viewBox="0 0 120 120" fill="currentColor" aria-hidden="true">
      <rect x="28" y="88" width="54" height="20" rx="8"/>
      <path d="M30 85 L30 46 C30 22, 78 22, 78 46 L78 58 L88 46 C96 38, 108 49, 99 61 L78 85 Z"/>
    </svg>
  `,

  // 17. Candle (melting wax pillar, wick & bright teardrop flame on small saucer)
  candle: `
    <svg viewBox="0 0 120 120" fill="currentColor" aria-hidden="true">
      <path d="M60 8 C70 22, 74 34, 60 40 C46 34, 50 22, 60 8 Z"/>
      <rect x="57" y="40" width="6" height="10" rx="2"/>
      <path d="M40 50 L80 50 L80 96 L40 96 Z"/>
      <path d="M40 56 C40 66, 48 68, 48 56 Z"/>
      <path d="M64 56 C64 72, 73 74, 73 56 Z"/>
      <ellipse cx="60" cy="100" rx="34" ry="9"/>
      <path d="M90 92 C104 92, 104 106, 90 104" fill="none" stroke="currentColor" stroke-width="5"/>
    </svg>
  `,

  // 18. Angel (floating halo, wide feathered wings, gown silhouette)
  angel: `
    <svg viewBox="0 0 120 120" fill="currentColor" aria-hidden="true">
      <ellipse cx="60" cy="16" rx="16" ry="5" fill="none" stroke="currentColor" stroke-width="4.5"/>
      <circle cx="60" cy="36" r="13"/>
      <path d="M48 52 C28 32, 10 38, 14 58 C18 70, 32 76, 46 72 Z"/>
      <path d="M72 52 C92 32, 110 38, 106 58 C102 70, 88 76, 74 72 Z"/>
      <path d="M49 48 L71 48 L86 106 L34 106 Z"/>
    </svg>
  `,

  // 19. Ornament / Bauble (round hanging ball with scalloped metal cap & hook)
  ornament: `
    <svg viewBox="0 0 120 120" fill="currentColor" aria-hidden="true">
      <path d="M60 10 C53 10, 50 18, 56 22 L64 22 C70 18, 67 10, 60 10 Z" fill="none" stroke="currentColor" stroke-width="4.5"/>
      <rect x="46" y="21" width="28" height="14" rx="4"/>
      <circle cx="60" cy="70" r="39"/>
    </svg>
  `,

  // 20. Fireplace (mantle shelf, arched brick hearth, blazing flame inside!)
  fireplace: `
    <svg viewBox="0 0 120 120" fill="currentColor" aria-hidden="true">
      <defs>
        <mask id="fp-cut">
          <rect width="120" height="120" fill="white"/>
          <path d="M36 106 L36 68 C36 52, 84 52, 84 68 L84 106 Z" fill="black"/>
          <path d="M60 66 C70 80, 74 96, 60 102 C46 96, 50 80, 60 66 Z" fill="white"/>
        </mask>
      </defs>
      <g mask="url(#fp-cut)">
        <rect x="12" y="28" width="96" height="12" rx="4"/>
        <rect x="20" y="40" width="80" height="66" rx="4"/>
      </g>
      <rect x="10" y="103" width="100" height="8" rx="4"/>
      <path d="M30 28 L30 16 L40 16 L40 24 L35 28 Z"/>
      <path d="M78 28 L78 16 L88 16 L88 24 L83 28 Z"/>
    </svg>
  `
};
