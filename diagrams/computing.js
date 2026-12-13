// diagrams/computing.js — SVG diagrams for Computing lessons.
// DIAGRAMS is declared once in core/globals.js; this file only adds keys.

// ── Input → Process → Output, with Storage ──────────────────────────────────
DIAGRAMS["comp-ipo"] = `<svg viewBox="0 0 300 150" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs><marker id="cipo-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#475569"/></marker></defs>
  <rect x="8" y="30" width="78" height="46" rx="8" fill="#e0f2fe" stroke="#0ea5e9" stroke-width="2"/>
  <text x="47" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">INPUT</text>
  <text x="47" y="65" text-anchor="middle" font-size="7.5" fill="#334155">keyboard, sensor</text>
  <rect x="111" y="30" width="78" height="46" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
  <text x="150" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">PROCESS</text>
  <text x="150" y="65" text-anchor="middle" font-size="7.5" fill="#334155">CPU runs program</text>
  <rect x="214" y="30" width="78" height="46" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
  <text x="253" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">OUTPUT</text>
  <text x="253" y="65" text-anchor="middle" font-size="7.5" fill="#334155">screen, speaker</text>
  <rect x="111" y="104" width="78" height="38" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <text x="150" y="121" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">STORAGE</text>
  <text x="150" y="134" text-anchor="middle" font-size="7.5" fill="#334155">keeps data for later</text>
  <line x1="86" y1="53" x2="109" y2="53" stroke="#475569" stroke-width="2" marker-end="url(#cipo-a)"/>
  <line x1="189" y1="53" x2="212" y2="53" stroke="#475569" stroke-width="2" marker-end="url(#cipo-a)"/>
  <line x1="143" y1="78" x2="143" y2="102" stroke="#475569" stroke-width="2" marker-end="url(#cipo-a)"/>
  <line x1="157" y1="102" x2="157" y2="78" stroke="#475569" stroke-width="2" marker-end="url(#cipo-a)"/>
  <text x="150" y="18" text-anchor="middle" font-size="9" fill="#64748b">Every computer follows this pattern</text>
</svg>`;

// ── Inside the CPU ──────────────────────────────────────────────────────────
DIAGRAMS["comp-cpu"] = `<svg viewBox="0 0 300 170" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs><marker id="ccpu-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#475569"/></marker></defs>
  <rect x="6" y="8" width="196" height="154" rx="10" fill="#f1f5f9" stroke="#0ea5e9" stroke-width="2.5"/>
  <text x="104" y="24" text-anchor="middle" font-size="11" font-weight="800" fill="#0c4a6e">CPU</text>
  <rect x="16" y="34" width="84" height="48" rx="6" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="58" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4c1d95">Control Unit</text>
  <text x="58" y="68" text-anchor="middle" font-size="7" fill="#334155">fetches &amp; decodes,</text>
  <text x="58" y="77" text-anchor="middle" font-size="7" fill="#334155">directs everything</text>
  <rect x="108" y="34" width="84" height="48" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="150" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">ALU</text>
  <text x="150" y="68" text-anchor="middle" font-size="7" fill="#334155">calculations &amp;</text>
  <text x="150" y="77" text-anchor="middle" font-size="7" fill="#334155">comparisons</text>
  <rect x="16" y="90" width="176" height="28" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="104" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7f1d1d">Registers</text>
  <text x="104" y="113" text-anchor="middle" font-size="7" fill="#334155">tiny, fastest storage for the data in use right now</text>
  <rect x="16" y="126" width="120" height="28" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="76" y="138" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">Cache</text>
  <text x="76" y="149" text-anchor="middle" font-size="7" fill="#334155">fast copies of frequent data</text>
  <circle cx="166" cy="140" r="14" fill="#e0f2fe" stroke="#0ea5e9" stroke-width="1.5"/>
  <text x="166" y="143" text-anchor="middle" font-size="7.5" font-weight="700" fill="#0c4a6e">Clock</text>
  <rect x="226" y="58" width="68" height="56" rx="8" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>
  <text x="260" y="82" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">RAM</text>
  <text x="260" y="96" text-anchor="middle" font-size="7" fill="#334155">main memory</text>
  <line x1="203" y1="78" x2="224" y2="78" stroke="#475569" stroke-width="2" marker-end="url(#ccpu-a)"/>
  <line x1="224" y1="94" x2="203" y2="94" stroke="#475569" stroke-width="2" marker-end="url(#ccpu-a)"/>
  <text x="214" y="72" text-anchor="middle" font-size="6.5" fill="#64748b">buses</text>
</svg>`;

// ── Fetch–decode–execute cycle ──────────────────────────────────────────────
DIAGRAMS["comp-fde"] = `<svg viewBox="0 0 260 170" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs><marker id="cfde-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#475569"/></marker></defs>
  <rect x="66" y="6" width="128" height="44" rx="10" fill="#e0f2fe" stroke="#0ea5e9" stroke-width="2"/>
  <text x="130" y="25" text-anchor="middle" font-size="12" font-weight="800" fill="#0c4a6e">1. FETCH</text>
  <text x="130" y="40" text-anchor="middle" font-size="7.5" fill="#334155">get next instruction from RAM</text>
  <rect x="160" y="112" width="96" height="48" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
  <text x="208" y="132" text-anchor="middle" font-size="12" font-weight="800" fill="#4c1d95">2. DECODE</text>
  <text x="208" y="147" text-anchor="middle" font-size="7.5" fill="#334155">work out what it means</text>
  <rect x="4" y="112" width="96" height="48" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
  <text x="52" y="132" text-anchor="middle" font-size="12" font-weight="800" fill="#14532d">3. EXECUTE</text>
  <text x="52" y="147" text-anchor="middle" font-size="7.5" fill="#334155">carry it out (ALU)</text>
  <path d="M194 36 Q226 60 214 108" fill="none" stroke="#475569" stroke-width="2" marker-end="url(#cfde-a)"/>
  <path d="M158 140 L104 140" fill="none" stroke="#475569" stroke-width="2" marker-end="url(#cfde-a)"/>
  <path d="M46 108 Q36 60 64 36" fill="none" stroke="#475569" stroke-width="2" marker-end="url(#cfde-a)"/>
  <text x="130" y="92" text-anchor="middle" font-size="8.5" fill="#64748b">repeat billions of</text>
  <text x="130" y="104" text-anchor="middle" font-size="8.5" fill="#64748b">times per second</text>
</svg>`;

// ── Memory hierarchy ────────────────────────────────────────────────────────
DIAGRAMS["comp-memory-hierarchy"] = `<svg viewBox="0 0 300 170" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs><marker id="cmh-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#475569"/></marker></defs>
  <polygon points="130,8 152,8 172,40 110,40" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="141" y="30" text-anchor="middle" font-size="8.5" font-weight="700" fill="#7f1d1d">Registers</text>
  <polygon points="110,42 172,42 192,74 90,74" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="141" y="62" text-anchor="middle" font-size="9" font-weight="700" fill="#78350f">Cache</text>
  <polygon points="90,76 192,76 212,108 70,108" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.5"/>
  <text x="141" y="96" text-anchor="middle" font-size="9" font-weight="700" fill="#0c4a6e">RAM (main memory)</text>
  <polygon points="70,110 212,110 236,160 46,160" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="141" y="132" text-anchor="middle" font-size="9" font-weight="700" fill="#14532d">Secondary storage</text>
  <text x="141" y="145" text-anchor="middle" font-size="7.5" fill="#334155">SSD, hard disk, cloud</text>
  <line x1="24" y1="156" x2="24" y2="14" stroke="#475569" stroke-width="2" marker-end="url(#cmh-a)"/>
  <text x="14" y="86" text-anchor="middle" font-size="8" fill="#475569" transform="rotate(-90 14 86)">faster, smaller, dearer</text>
  <line x1="262" y1="14" x2="262" y2="156" stroke="#475569" stroke-width="2" marker-end="url(#cmh-a)"/>
  <text x="276" y="86" text-anchor="middle" font-size="8" fill="#475569" transform="rotate(90 276 86)">slower, bigger, cheaper</text>
</svg>`;

// ── Software layers ─────────────────────────────────────────────────────────
DIAGRAMS["comp-os-layers"] = `<svg viewBox="0 0 280 160" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="40" y="6" width="200" height="30" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="140" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">👤 User</text>
  <rect x="20" y="44" width="240" height="32" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="140" y="58" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">Application software</text>
  <text x="140" y="70" text-anchor="middle" font-size="7.5" fill="#334155">browser · games · word processor</text>
  <rect x="10" y="84" width="260" height="32" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="140" y="98" text-anchor="middle" font-size="10" font-weight="700" fill="#4c1d95">Operating system + drivers + utilities</text>
  <text x="140" y="110" text-anchor="middle" font-size="7.5" fill="#334155">memory · multitasking · files · devices · security</text>
  <rect x="0" y="124" width="280" height="32" rx="8" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.5"/>
  <text x="140" y="138" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">Hardware</text>
  <text x="140" y="150" text-anchor="middle" font-size="7.5" fill="#334155">CPU · RAM · storage · screen · keyboard</text>
</svg>`;
