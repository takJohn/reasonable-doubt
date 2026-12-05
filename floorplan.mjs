// Hand-inked architectural floorplans for spatial sightline & movement reasoning.
export const floorplans = {
  stage1: {
    ref: 'DIAGRAM · MERCER HALL',
    title: 'Cash-office corridor plan',
    source: 'Agreed site sketch · not to scale',
    caption: 'Badge reader 014 logs corridor entry only (no camera). Sam says the cash-office door was already open when he fetched his phone from the shelf. Leah saw a green jacket leaving from down the corridor with its back turned.',
    svg: `<svg class="floorplan-svg" viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Floorplan of Mercer Hall cash office and corridor">
      <rect width="640" height="360" fill="#f8f1df"/>
      <g stroke="#3c2f23" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <!-- Outer walls -->
        <path d="M40 36 H600 V318 H40 Z" stroke-width="3"/>
        <!-- Cash office partition -->
        <path d="M40 190 H245 M315 190 H375 V36" stroke-width="3"/>
        <!-- Open cash office door swing -->
        <path d="M245 190 L292 146" stroke-width="2"/>
        <path d="M292 146 A62 62 0 0 1 315 190" stroke-dasharray="4 4" stroke-width="1.3" stroke="#7d6952"/>
        <!-- Corridor badge door on right -->
        <path d="M510 190 V318" stroke-width="3"/>
        <path d="M510 230 L470 264" stroke-width="2"/>
        <path d="M470 264 A48 48 0 0 0 510 278" stroke-dasharray="4 4" stroke-width="1.3" stroke="#7d6952"/>
      </g>
      <!-- Cash drawer & desk -->
      <rect x="78" y="64" width="112" height="44" fill="#e5d3b0" stroke="#3c2f23" stroke-width="1.8"/>
      <rect x="108" y="76" width="52" height="20" fill="#cfa76e" stroke="#3c2f23" stroke-width="1.4"/>
      <text x="134" y="124" text-anchor="middle" font-family="Georgia,serif" font-size="13" fill="#3c2f23">Cash drawer (£600)</text>
      <!-- Shelf with phone -->
      <rect x="292" y="62" width="62" height="24" fill="#e5d3b0" stroke="#3c2f23" stroke-width="1.6"/>
      <text x="323" y="102" text-anchor="middle" font-family="Georgia,serif" font-size="12" fill="#3c2f23">Shelf (phone)</text>
      <!-- Badge reader -->
      <circle cx="510" cy="212" r="7" fill="#9e3b2e" stroke="#3c2f23" stroke-width="1.6"/>
      <text x="556" y="216" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#7d2c22">BADGE 014</text>
      <text x="556" y="231" text-anchor="middle" font-family="Georgia,serif" font-size="11" fill="#635340">20:46:12</text>
      <text x="556" y="246" text-anchor="middle" font-family="Georgia,serif" font-size="11" font-style="italic" fill="#635340">(no camera)</text>
      <!-- Leah's vantage point & sightline -->
      <circle cx="94" cy="264" r="9" fill="#35584a" stroke="#233630" stroke-width="1.8"/>
      <text x="94" y="290" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="600" fill="#233630">Leah (~20:50)</text>
      <path d="M104 260 L278 194" stroke="#35584a" stroke-width="1.8" stroke-dasharray="6 4"/>
      <circle cx="282" cy="192" r="8" fill="#5e7f5a" stroke="#233630" stroke-width="1.6"/>
      <text x="282" y="217" text-anchor="middle" font-family="Georgia,serif" font-size="12" fill="#2d472c">Green jacket</text>
      <text x="282" y="232" text-anchor="middle" font-family="Georgia,serif" font-size="11" font-style="italic" fill="#5b4e3d">(back turned)</text>
      <!-- Room labels -->
      <text x="205" y="166" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.5" fill="#70614b">CASH OFFICE</text>
      <text x="372" y="298" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.5" fill="#70614b">CORRIDOR</text>
      <text x="488" y="114" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-style="italic" fill="#6f614d">Window: 20:30 – 21:00</text>
      <text x="488" y="132" text-anchor="middle" font-family="Georgia,serif" font-size="11" fill="#6f614d">6 identical jackets issued</text>
    </svg>`
  },
  stage2: {
    ref: 'DIAGRAM · LINDEN THEATRE',
    title: 'Prompt corner & backstage sightlines',
    source: 'Agreed stage plan · not to scale',
    caption: 'Jo stood at the prompt corner facing the stage haze. The folded wing curtain blocked Jo’s view of the backstage passage. Alf was in the passage by the costume rail and saw a grey wisp drifting on a draught.',
    svg: `<svg class="floorplan-svg" viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Floorplan of Linden Theatre prompt corner, curtain, and backstage passage">
      <rect width="640" height="360" fill="#f6f2e8"/>
      <!-- Stage area -->
      <rect x="40" y="36" width="330" height="205" fill="#eae2cf" stroke="#333c42" stroke-width="2.4"/>
      <text x="165" y="64" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.8" fill="#5e6569">STAGE</text>
      <!-- White haze cloud on stage -->
      <ellipse cx="170" cy="140" rx="88" ry="44" fill="#dce6ec" stroke="#7d95a3" stroke-width="1.5" stroke-dasharray="5 4"/>
      <text x="170" y="144" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-style="italic" fill="#3a5260">White haze cue</text>
      <!-- Backstage passage -->
      <rect x="370" y="36" width="230" height="205" fill="#e5e8ec" stroke="#333c42" stroke-width="2.4"/>
      <text x="495" y="64" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.6" fill="#4f5a63">BACKSTAGE PASSAGE</text>
      <!-- Folded curtain wall (sightline blocker) -->
      <path d="M370 112 Q358 124 370 136 Q382 148 370 160 Q358 172 370 184 Q382 196 370 208" stroke="#7d2c28" stroke-width="7" fill="none" stroke-linecap="round"/>
      <text x="312" y="164" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="600" fill="#7d2c28" stroke="#eae2cf" stroke-width="4" paint-order="stroke">Folded curtain</text>
      <!-- Costume rail & grey wisp -->
      <rect x="488" y="108" width="84" height="22" fill="#d3c5ad" stroke="#333c42" stroke-width="1.6"/>
      <text x="530" y="146" text-anchor="middle" font-family="Georgia,serif" font-size="12" fill="#333c42">Costume rail</text>
      <ellipse cx="524" cy="80" rx="38" ry="15" fill="#9ea8b0" fill-opacity="0.55" stroke="#535d66" stroke-dasharray="3 3"/>
      <text x="524" y="84" text-anchor="middle" font-family="Georgia,serif" font-size="11" font-style="italic" fill="#2c3338">Grey wisp</text>
      <!-- Alf -->
      <circle cx="536" cy="184" r="9" fill="#496070" stroke="#253138" stroke-width="1.8"/>
      <text x="536" y="209" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="600" fill="#253138">Alf (dresser)</text>
      <text x="536" y="224" text-anchor="middle" font-family="Georgia,serif" font-size="11" font-style="italic" fill="#525d66">couldn’t see Robin</text>
      <!-- Prompt corner box at bottom -->
      <rect x="255" y="241" width="180" height="84" fill="#f1e6cf" stroke="#333c42" stroke-width="2.2"/>
      <text x="345" y="314" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.4" fill="#685741">PROMPT CORNER</text>
      <!-- Jo & Robin -->
      <circle cx="305" cy="274" r="9" fill="#8b5a2b" stroke="#2c2218" stroke-width="1.8"/>
      <text x="275" y="295" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="600" fill="#2c2218">Jo</text>
      <circle cx="386" cy="274" r="9" fill="#2f5a4a" stroke="#1b332a" stroke-width="1.8"/>
      <text x="415" y="295" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="600" fill="#1b332a">Robin</text>
      <!-- Alarm bell -->
      <circle cx="422" cy="256" r="6" fill="#a83226" stroke="#2c2218" stroke-width="1.5"/>
      <text x="444" y="260" text-anchor="start" font-family="ui-monospace,monospace" font-size="10" fill="#8a281e">ALARM 20:46:21</text>
      <!-- Jo's sightline to stage (clear) & blocked to passage -->
      <path d="M298 266 L205 168" stroke="#8b5a2b" stroke-width="1.8" stroke-dasharray="6 4"/>
      <path d="M312 267 L365 186" stroke="#a83226" stroke-width="1.6" stroke-dasharray="3 4"/>
      <text x="314" y="226" text-anchor="middle" font-family="Georgia,serif" font-size="11" font-style="italic" fill="#8a281e" stroke="#eae2cf" stroke-width="4" paint-order="stroke">blocked</text>
      <!-- Robin's sightline into passage -->
      <path d="M391 264 L504 96" stroke="#2f5a4a" stroke-width="2" stroke-dasharray="6 4"/>
    </svg>`
  },
  stage3: {
    ref: 'DIAGRAM · ALDER & SONS',
    title: 'Auction gallery & morning timeline',
    source: 'Agreed site sketch & route map · not to scale',
    caption: 'Clara remained at front reception (19:00–20:15). Daniel entered the gallery at 19:22 carrying a satchel and left at 19:39. The next morning, a grey-coated figure visited Harriet’s pawnbroker at 08:40; Daniel’s phone hit a Greenwich mast at 08:55 (a 25+ minute route).',
    svg: `<svg class="floorplan-svg" viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Floorplan of Alder and Sons Auction Gallery and Greenwich timeline">
      <rect width="640" height="360" fill="#f7f1e7"/>
      <!-- Auction Gallery -->
      <rect x="36" y="34" width="340" height="196" fill="#efe6d8" stroke="#3b262d" stroke-width="2.4"/>
      <text x="206" y="58" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.8" fill="#6b525a">MAIN GALLERY</text>
      <!-- Silver cabinet (Exhibit I) -->
      <rect x="74" y="84" width="110" height="40" fill="#dfc9a6" stroke="#3b262d" stroke-width="1.8"/>
      <text x="129" y="108" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="600" fill="#3b262d">Silver cabinet</text>
      <text x="129" y="140" text-anchor="middle" font-family="Georgia,serif" font-size="11" font-style="italic" fill="#7d2c28">Unforced · brass filings</text>
      <!-- Lot 14 table -->
      <rect x="242" y="90" width="96" height="34" fill="#e5d7c1" stroke="#3b262d" stroke-width="1.5"/>
      <text x="290" y="111" text-anchor="middle" font-family="Georgia,serif" font-size="12" fill="#3b262d">Lot 14 (photos)</text>
      <!-- Daniel's path -->
      <circle cx="290" cy="176" r="8" fill="#5e3a48" stroke="#2c1920" stroke-width="1.6"/>
      <text x="290" y="200" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="600" fill="#2c1920">Daniel (19:22–19:39)</text>
      <path d="M290 168 L290 128" stroke="#5e3a48" stroke-width="1.6" stroke-dasharray="5 4"/>
      <path d="M188 104 L282 172" stroke="#8a6b54" stroke-width="1.3" stroke-dasharray="3 4"/>
      <!-- Reception desk on right -->
      <rect x="376" y="110" width="228" height="120" fill="#ebe2d5" stroke="#3b262d" stroke-width="2.4"/>
      <text x="490" y="134" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" letter-spacing="1.6" fill="#6b525a">FRONT RECEPTION</text>
      <circle cx="490" cy="172" r="9" fill="#2f5a4a" stroke="#1b332a" stroke-width="1.8"/>
      <text x="490" y="198" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="600" fill="#1b332a">Clara Vance</text>
      <text x="490" y="213" text-anchor="middle" font-family="Georgia,serif" font-size="11" font-style="italic" fill="#594a4f">at desk 19:00–20:15</text>
      <!-- Missing key note -->
      <rect x="392" y="34" width="212" height="58" fill="#f3e4d7" stroke="#8a4b3c" stroke-width="1.5" stroke-dasharray="4 3"/>
      <text x="498" y="57" text-anchor="middle" font-family="Georgia,serif" font-size="12" font-weight="600" fill="#7d2c28">Missing spare key</text>
      <text x="498" y="75" text-anchor="middle" font-family="Georgia,serif" font-size="11" fill="#59433d">Lost 6 months ago · lock unchanged</text>
      <!-- Morning timeline strip at bottom -->
      <rect x="36" y="252" width="568" height="76" fill="#f0e7da" stroke="#3b262d" stroke-width="1.8"/>
      <text x="320" y="272" text-anchor="middle" font-family="ui-monospace,monospace" font-size="10.5" letter-spacing="1.4" fill="#6b525a">NEXT MORNING · 15-MINUTE GAP ON A 25+ MINUTE ROUTE</text>
      <circle cx="132" cy="296" r="7" fill="#8b5a2b" stroke="#3b262d" stroke-width="1.5"/>
      <text x="132" y="317" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="600" fill="#3b262d">08:40 Pawnbroker</text>
      <path d="M144 296 H492" stroke="#7d2c28" stroke-width="2" stroke-dasharray="6 4"/>
      <text x="318" y="291" text-anchor="middle" font-family="Georgia,serif" font-size="11" font-style="italic" fill="#7d2c28" stroke="#f0e7da" stroke-width="4" paint-order="stroke">15 min gap (route ≥ 25 min)</text>
      <circle cx="504" cy="296" r="7" fill="#35584a" stroke="#3b262d" stroke-width="1.5"/>
      <text x="504" y="317" text-anchor="middle" font-family="Georgia,serif" font-size="11.5" font-weight="600" fill="#3b262d">08:55 Greenwich mast</text>
    </svg>`
  }
}
