/* Gaya kustom disuntikkan lewat JavaScript */

const siagalokaStyle = document.createElement('style');
siagalokaStyle.textContent = `

    * { box-sizing: border-box; }
    body {
      background-color: #120c07;
      color: #fefce8;
      font-family: 'Inter', sans-serif;
      overflow-x: hidden;
    }

    ::-webkit-scrollbar { width: 5px; height: 5px; }
    ::-webkit-scrollbar-track { background: rgba(26, 16, 9, 0.6); }
    ::-webkit-scrollbar-thumb { background: #77391a; border-radius: 9999px; }
    ::-webkit-scrollbar-thumb:hover { background: #d9840b; }

    .eoc-glass {
      background: rgba(24, 15, 8, 0.94);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border: 1px solid rgba(119, 57, 26, 0.85);
      box-shadow: 0 12px 32px -4px rgba(0, 0, 0, 0.78);
    }

    /* Light Mode Theme Overrides */
    html.light body { background-color: #f8fafc; color: #0f172a; }
    html.light header {
      background-color: rgba(255, 255, 255, 0.98) !important;
      border-color: #cbd5e1 !important;
      color: #0f172a !important;
    }
    html.light .eoc-glass {
      background: rgba(255, 255, 255, 0.97) !important;
      border: 1px solid #cbd5e1 !important;
      box-shadow: 0 10px 28px -5px rgba(15, 23, 42, 0.14) !important;
      color: #0f172a !important;
    }
    html.light .text-white,
    html.light .text-slate-200,
    html.light .text-slate-300,
    html.light .text-amber-100,
    html.light .text-amber-100\\/80,
    html.light .text-amber-200,
    html.light .text-amber-200\\/75,
    html.light .text-amber-200\\/80 { color: #0f172a !important; }
    html.light .text-slate-400,
    html.light .text-slate-500 { color: #475569 !important; }
    html.light .text-slate-100 { color: #0f172a !important; }
    html.light .text-\\[\\#dbcd0f\\],
    html.light .text-amber-300,
    html.light .text-amber-400 { color: #b45309 !important; }
    html.light .text-purple-200,
    html.light .text-purple-300 { color: #7e22ce !important; }
    html.light .text-blue-200 { color: #1d4ed8 !important; }
    html.light .text-emerald-200 { color: #047857 !important; }
    html.light .text-cyan-200 { color: #0369a1 !important; }
    html.light .text-rose-200,
    html.light .text-rose-300 { color: #be123c !important; }
    html.light .text-blue-300 { color: #1d4ed8 !important; }
    html.light .text-cyan-300,
    html.light .text-cyan-400 { color: #0369a1 !important; }
    html.light .text-emerald-300,
    html.light .text-emerald-400 { color: #047857 !important; }
    html.light .bg-\\[\\#23150b\\],
    html.light .bg-\\[\\#23150b\\]\\/90,
    html.light .bg-\\[\\#180f08\\]\\/90,
    html.light .bg-slate-900,
    html.light .bg-slate-900\\/90,
    html.light .bg-slate-950,
    html.light .bg-slate-950\\/80,
    html.light .bg-slate-800 {
      background-color: #f1f5f9 !important;
      border-color: #cbd5e1 !important;
      color: #0f172a !important;
    }
    html.light .hover\\:bg-\\[\\#2e1c0f\\]:hover,
    html.light .hover\\:bg-\\[\\#77391a\\]\\/40:hover,
    html.light .hover\\:bg-\\[\\#77391a\\]\\/50:hover {
      background-color: #e2e8f0 !important;
    }
    html.light .border-\\[\\#77391a\\],
    html.light .border-\\[\\#77391a\\]\\/60,
    html.light .border-\\[\\#77391a\\]\\/70,
    html.light .divide-\\[\\#77391a\\] > :not([hidden]) ~ :not([hidden]) {
      border-color: #cbd5e1 !important;
    }
    html.light input, html.light select, html.light textarea {
      background-color: #ffffff !important;
      color: #0f172a !important;
      border-color: #cbd5e1 !important;
    }
    html.light #map-address-search-input {
      background-color: transparent !important;
      color: #0f172a !important;
    }
    html.light #map-address-search-input::placeholder {
      color: #64748b !important;
    }
    html.light button.bg-\\[\\#e25b00\\],
    html.light .nav-btn.bg-\\[\\#e25b00\\],
    html.light .inc-filter-btn.bg-\\[\\#e25b00\\],
    html.light .bm-top-btn.bg-\\[\\#e25b00\\],
    html.light .bg-cyan-600,
    html.light .bg-emerald-600,
    html.light .bg-blue-600,
    html.light .bg-purple-600,
    html.light .bg-rose-600,
    html.light .bg-amber-600,
    html.light .bg-red-600 { color: #ffffff !important; }
    html.light button.bg-\\[\\#e25b00\\] *,
    html.light .nav-btn.bg-\\[\\#e25b00\\] * { color: #ffffff !important; }

    /* Leaflet Map & Filters */
    .leaflet-container {
      background: #140d08 !important;
      font-family: 'Inter', sans-serif !important;
      width: 100% !important;
      height: 100% !important;
    }
    .osm-standard-clear {
      filter: brightness(96%) contrast(105%);
    }
    .leaflet-popup-content-wrapper {
      background: rgba(24, 15, 8, 0.97) !important;
      color: #fefce8 !important;
      border: 1px solid #77391a !important;
      border-radius: 12px !important;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.85) !important;
    }
    .leaflet-popup-tip { background: rgba(24, 15, 8, 0.97) !important; }
    .leaflet-control-zoom {
      border: 1px solid #77391a !important;
      border-radius: 10px !important;
      overflow: hidden;
    }
    .leaflet-control-zoom a {
      background: rgba(24, 15, 8, 0.94) !important;
      color: #dbcd0f !important;
      border-bottom: 1px solid #77391a !important;
    }
    .leaflet-control-attribution {
      background: rgba(18, 12, 7, 0.8) !important;
      color: #a16207 !important;
      font-size: 10px !important;
    }
    .leaflet-control-attribution a { color: #d9840b !important; }

    .awasana-marker {
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 10px;
      border: 1.5px solid #ffffff;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.75);
      transition: transform 0.15s ease;
    }
    .awasana-marker:hover { transform: scale(1.14); z-index: 999 !important; }
    .pulse-critical { animation: pulseRing 2s infinite; }
    @keyframes pulseRing {
      0% { box-shadow: 0 0 0 0 rgba(226, 91, 0, 0.85); }
      70% { box-shadow: 0 0 0 12px rgba(226, 91, 0, 0); }
      100% { box-shadow: 0 0 0 0 rgba(226, 91, 0, 0); }
    }
`;
document.head.appendChild(siagalokaStyle);
