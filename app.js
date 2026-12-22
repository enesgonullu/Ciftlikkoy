(function () {
  "use strict";

  const MAP_SHEETS = [
    { id: "1.1", day: 1, file: "https://i.imgur.com/MowpSd0.jpeg", kmRange: "0.0 – 2.35 km", coords: "41.340°N – 41.346°N, 28.407°E – 28.416°E", desc: "Başlangıç pini (Çiftlikköy), köy içi dönüş ve kuzey çıkış. Enes (0–2 km) tamamı + Ege (2–4 km) başlangıcı." },
    { id: "1.2", day: 1, file: "assets/maps/page_02.jpg", kmRange: "2.35 – 3.73 km", coords: "41.343°N – 41.352°N, 28.395°E – 28.407°E", desc: "Tarla ve orman sınırı boyunca kuzeybatıya çıkış. Ege (2–4 km)." },
    { id: "1.3", day: 1, file: "assets/maps/page_03.jpg", kmRange: "3.73 – 4.87 km", coords: "41.352°N – 41.361°N, 28.392°E – 28.404°E", desc: "Açık tarım arazileri ve köy yolları geçişi. Ege (2–4 km) sonu + Neslihan (4–6 km) başlangıcı." },
    { id: "1.4", day: 1, file: "assets/maps/page_04.jpg", kmRange: "4.87 – 6.15 km", coords: "41.361°N – 41.367°N, 28.398°E – 28.410°E", desc: "Asfalt yol kesişimi sonrası vadi hattı boyunca doğuya ilerleyiş. Neslihan (4–6 km) sonu + Şevval (6–8 km) başlangıcı." },
    { id: "1.5", day: 1, file: "assets/maps/page_05.jpg", kmRange: "6.15 – 8.00 km", coords: "41.367°N – 41.376°N, 28.410°E – 28.422°E", desc: "Orman sırtından vadiye iniş ve 1. Kamp Alanı (çadır işareti). Şevval (6–8 km)." },

    { id: "2.1", day: 2, file: "assets/maps/page_06.jpg", kmRange: "0.0 – 1.48 km", coords: "41.367°N – 41.376°N, 28.422°E – 28.434°E", desc: "1. Kamp Alanından çıkış, tarla kenarları ve doğuya yönelen orman yolu. Yiğit Aras (0–2 km)." },
    { id: "2.2", day: 2, file: "assets/maps/page_07.jpg", kmRange: "1.48 – 2.59 km", coords: "41.370°N – 41.379°N, 28.434°E – 28.446°E", desc: "Yoğun orman içi toprak yol boyunca kuzeydoğuya tırmanış. Yiğit Aras (0–2 km) sonu + Naz (2–4 km) başlangıcı." },
    { id: "2.3", day: 2, file: "assets/maps/page_08.jpg", kmRange: "2.59 – 4.34 km", coords: "41.379°N – 41.388°N, 28.431°E – 28.443°E", desc: "Büyük kuzey dönüşü ve orman sınırından batıya yöneliş. Naz (2–4 km) sonu + Enes (4–6 km) başlangıcı." },
    { id: "2.4", day: 2, file: "assets/maps/page_09.jpg", kmRange: "4.34 – 5.55 km", coords: "41.379°N – 41.385°N, 28.419°E – 28.431°E", desc: "Kuzeyde geniş tarım parselleri, güneyde yoğun orman hattı. Enes (4–6 km)." },
    { id: "2.5", day: 2, file: "assets/maps/page_10.jpg", kmRange: "5.55 – 6.84 km", coords: "41.379°N – 41.385°N, 28.407°E – 28.419°E", desc: "Dere yatağına paralel uzanan orman sınırı patikası. Enes (4–6 km) sonu + Ege (6–8 km) başlangıcı." },
    { id: "2.6", day: 2, file: "assets/maps/page_11.jpg", kmRange: "6.84 – 8.00 km", coords: "41.379°N – 41.388°N, 28.395°E – 28.407°E", desc: "Ağaçlık yol boyunca 2. Kamp Alanına (çadır işareti) varış. Ege (6–8 km)." },

    { id: "3.1", day: 3, file: "assets/maps/page_12.jpg", kmRange: "0.0 – 1.16 km", coords: "41.379°N – 41.388°N, 28.383°E – 28.395°E", desc: "2. Kamp Alanından çıkış, tarım alanları ve köy yolu geçişi. Neslihan (0–2 km)." },
    { id: "3.2", day: 3, file: "assets/maps/page_13.jpg", kmRange: "1.16 – 2.37 km", coords: "41.379°N – 41.385°N, 28.371°E – 28.383°E", desc: "Orman ve tarla sınırı arasında batıya devam. Neslihan (0–2 km) sonu + Şevval (2–4 km) başlangıcı." },
    { id: "3.3", day: 3, file: "assets/maps/page_14.jpg", kmRange: "2.37 – 3.39 km", coords: "41.379°N – 41.385°N, 28.359°E – 28.371°E", desc: "Geniş yeşil açıklıklar ve açık ufuk hattı. Şevval (2–4 km)." },
    { id: "3.4", day: 3, file: "assets/maps/page_15.jpg", kmRange: "3.39 – 4.55 km", coords: "41.382°N – 41.391°N, 28.347°E – 28.359°E", desc: "Kuzeybatıya uzanan orman kenarı ve vadi hattı. Şevval (2–4 km) sonu + Naz (4–6 km) başlangıcı." },
    { id: "3.5", day: 3, file: "assets/maps/page_16.jpg", kmRange: "4.55 – 5.96 km", coords: "41.382°N – 41.391°N, 28.335°E – 28.347°E", desc: "Kuzey sırtını dolaşan geniş kavisli orman patikası. Naz (4–6 km)." },
    { id: "3.6", day: 3, file: "assets/maps/page_17.jpg", kmRange: "5.96 – 8.00 km", coords: "41.379°N – 41.388°N, 28.326°E – 28.338°E", desc: "Kıvrımlı dere/vadi geçişleri sonrası Bitiş Noktası (pin işareti). Yiğit Aras (6–8 km)." }
  ];

  function makePhotos(day, seg, count) {
    const arr = [];
    for (let i = 1; i <= count; i++) {
      const idx = String(i).padStart(2, "0");
      arr.push(`assets/photos/d${day}_s${seg}_${idx}.jpg`);
    }
    return arr;
  }

  const DAYS = [
    {
      day: 1,
      title: "1. Gün — Çiftlikköy Çıkışı → 1. Kamp Alanı",
      routeLabel: "Kırmızı Rota • 8 km • 1.1 – 1.5 Paftaları",
      startEnd: "41.340°N, 28.408°E → 41.369°N, 28.421°E",
      weather: "Çok bulutlu ve serin",
      segments: [
        {
          id: "d1s1",
          day: 1,
          range: "0–2 km",
          cumRange: "0–2 km",
          cumMid: 1,
          person: "Enes",
          elevation: 70,
          pressure: 1000,
          maps: ["1.1"],
          mapDetail: "Pafta 1.1 (0.0 – 2.0 km arası; başlangıç pininden kuzey çıkışa kadar)",
          noteType: "obs",
          note: "Yürüyüşe Çiftlikköy merkezinden başlandı. İlk 2 km boyunca açık tarım arazileri, asfalt ve toprak karışımı köy yolları ile bulutlu gökyüzü altında uzanan hafif tepeler gözlemlendi.",
          photos: makePhotos(1, 1, 7)
        },
        {
          id: "d1s2",
          day: 1,
          range: "2–4 km",
          cumRange: "2–4 km",
          cumMid: 3,
          person: "Ege",
          elevation: 99,
          pressure: 996,
          maps: ["1.1", "1.2", "1.3"],
          mapDetail: "Pafta 1.1 sonu (~2.0–2.35 km), Pafta 1.2 tamamı (2.35–3.73 km), Pafta 1.3 başlangıcı (~3.73–4.0 km)",
          noteType: "verified",
          note: "Yol boyunca gördüğümüz koyun, tavuk gibi hayvanlar, büyük bir bina ,çöplük ve çamurlu bir hal almaya başlayan arazi bizim için dikkat çekiciydi.",
          photos: makePhotos(1, 2, 5)
        },
        {
          id: "d1s3",
          day: 1,
          range: "4–6 km",
          cumRange: "4–6 km",
          cumMid: 5,
          person: "Neslihan",
          elevation: 70,
          pressure: 1004,
          maps: ["1.3", "1.4"],
          mapDetail: "Pafta 1.3 devamı (~4.0–4.87 km) ve Pafta 1.4 (~4.87–6.0 km)",
          noteType: "obs",
          note: "Bu bölümde rakım belirgin biçimde düşerek ovalar görüldü. Traktör izli çamurlu toprak yol, çitlerle çevrili tarlalar, çalılıklar ve yoğun bulutlu hava fotoğraflandı.",
          photos: makePhotos(1, 3, 6)
        },
        {
          id: "d1s4",
          day: 1,
          range: "6–8 km",
          cumRange: "6–8 km",
          cumMid: 7,
          person: "Şevval",
          elevation: 75,
          pressure: 1009,
          maps: ["1.4", "1.5"],
          mapDetail: "Pafta 1.4 sonu (~6.0–6.15 km) ve Pafta 1.5 tamamı (6.15–8.0 km; 1. Kamp Alanı)",
          noteType: "obs",
          note: "Günün son etabında tekrar yükselişe geçilerek sonbahar renklerine bürünmüş yaprak döken orman kenarına ve geniş yeşil çayır alanlarına ulaşıldı. Rota 1. kamp alanında son buldu.",
          photos: makePhotos(1, 4, 7)
        }
      ]
    },
    {
      day: 2,
      title: "2. Gün — 1. Kamp Alanı → 2. Kamp Alanı",
      routeLabel: "Mavi Rota • 8 km • 2.1 – 2.6 Paftaları",
      startEnd: "41.369°N, 28.421°E → 41.385°N, 28.395°E",
      weather: "Parçalı bulutlu ve Güneşli",
      segments: [
        {
          id: "d2s1",
          day: 2,
          range: "0–2 km",
          cumRange: "8–10 km",
          cumMid: 9,
          person: "Yiğit Aras",
          elevation: 70,
          pressure: 1010,
          maps: ["2.1", "2.2"],
          mapDetail: "Pafta 2.1 tamamı (0.0–1.48 km; 1. Kamp Alanından çıkış) ve Pafta 2.2 başlangıcı (~1.48–2.0 km)",
          noteType: "obs",
          note: "İkinci güne berrak ve parçalı bulutlu bir gökyüzüyle başlandı. Geniş yeşil alanlar, çit hatları ve orman kenarındaki açık patikalardan ilerlenerek kuzeydoğuya yöneldik.",
          photos: makePhotos(2, 1, 4)
        },
        {
          id: "d2s2",
          day: 2,
          range: "2–4 km",
          cumRange: "10–12 km",
          cumMid: 11,
          person: "Naz",
          elevation: 63,
          pressure: 1001,
          maps: ["2.2", "2.3"],
          mapDetail: "Pafta 2.2 devamı (~2.0–2.59 km) ve Pafta 2.3 (~2.59–4.0 km)",
          noteType: "obs",
          note: "Güneşli havaya rağmen zemin koşulları ağırlaştı. Traktör teker izlerinin oluşturduğu derin çamur ve su birikintileriyle kaplı orman sınırı ekibimizi epey zorladı. Ayrıca sevimli bir kurbağa bizi karşıladı.",
          photos: makePhotos(2, 2, 3)
        },
        {
          id: "d2s3",
          day: 2,
          range: "4–6 km",
          cumRange: "12–14 km",
          cumMid: 13,
          person: "Enes",
          elevation: 68,
          pressure: 1011,
          maps: ["2.3", "2.4", "2.5"],
          mapDetail: "Pafta 2.3 sonu (~4.0–4.34 km), Pafta 2.4 tamamı (4.34–5.55 km), Pafta 2.5 başlangıcı (~5.55–6.0 km)",
          noteType: "obs",
          note: "Günün en zorlu zemin koşullarına sahip rotasıydı. Yoğun çamurlu toprak patikalar ve ormanın içinde ekipmanlar ve fiziksel haritalar zarar görse de pes etmeden devam ettik.",
          photos: makePhotos(2, 3, 8)
        },
        {
          id: "d2s4",
          day: 2,
          range: "6–8 km",
          cumRange: "14–16 km",
          cumMid: 15,
          person: "Ege",
          elevation: 69,
          pressure: 1016,
          maps: ["2.5", "2.6"],
          mapDetail: "Pafta 2.5 sonu (~6.0–6.84 km) ve Pafta 2.6 tamamı (6.84–8.0 km; 2. Kamp Alanı)",
          noteType: "verified",
          note: "Ağaçların yoğun olduğu bir bölgeydi. Bazı zamanlar yol belirsizleşti, bu durum bizi yavaşlatmasına rağmen üstesinden geldik. Rota 2. kamp alanında son buldu.",
          photos: makePhotos(2, 4, 6)
        }
      ]
    },
    {
      day: 3,
      title: "3. Gün — 2. Kamp Alanı → Bitiş Noktası",
      routeLabel: "Kırmızı Rota • 8 km • 3.1 – 3.6 Paftaları",
      startEnd: "41.385°N, 28.395°E → 41.383°N, 28.326°E",
      weather: "Açık ve güneşli",
      segments: [
        {
          id: "d3s1",
          day: 3,
          range: "0–2 km",
          cumRange: "16–18 km",
          cumMid: 17,
          person: "Neslihan",
          elevation: 72,
          pressure: 1016,
          maps: ["3.1", "3.2"],
          mapDetail: "Pafta 3.1 tamamı (0.0–1.16 km; 2. Kamp Alanından çıkış) ve Pafta 3.2 (~1.16–2.0 km)",
          noteType: "obs",
          note: "Üçüncü günün sabahında açık mavi gökyüzü altında 2. kamp alanından yola çıkıldı. Tel örgülerle çevrili tarım alanları, yeşil çayırlar ve uzak tepelerin manzarası eşliğinde batıya ilerlendi.",
          photos: makePhotos(3, 1, 6)
        },
        {
          id: "d3s2",
          day: 3,
          range: "2–4 km",
          cumRange: "18–20 km",
          cumMid: 19,
          person: "Şevval",
          elevation: 67,
          pressure: 1016,
          maps: ["3.2", "3.3", "3.4"],
          mapDetail: "Pafta 3.2 sonu (~2.0–2.37 km), Pafta 3.3 tamamı (2.37–3.39 km), Pafta 3.4 başlangıcı (~3.39–4.0 km)",
          noteType: "obs",
          note: "Açık çayır alanlarından geçilirken ufuk çizgisinde sıralanan rüzgar türbinleri dikkat çekti. Yüksek basınç (1016 hPa) ve güneşli hava yürüyüş konforunu artırdı.",
          photos: makePhotos(3, 2, 6)
        },
        {
          id: "d3s3",
          day: 3,
          range: "4–6 km",
          cumRange: "20–22 km",
          cumMid: 21,
          person: "Naz",
          elevation: 86,
          pressure: 1014,
          maps: ["3.4", "3.5"],
          mapDetail: "Pafta 3.4 sonu (~4.0–4.55 km) ve Pafta 3.5 tamamı (4.55–5.96 km)",
          noteType: "obs",
          note: "Günün en yüksek rakımına (86 m) ulaşılan bölümde kuru sonbahar yapraklarıyla örtülü yoğun yaprak döken orman içi patikaları ve doğal ağaç dokusu fotoğraflandı.",
          photos: makePhotos(3, 3, 4)
        },
        {
          id: "d3s4",
          day: 3,
          range: "6–8 km",
          cumRange: "22–24 km",
          cumMid: 23,
          person: "Yiğit Aras",
          elevation: 81,
          pressure: 1015,
          maps: ["3.5", "3.6"],
          mapDetail: "Pafta 3.5–3.6 geçişi ve Pafta 3.6 tamamı (5.96–8.0 km; Bitiş Noktası)",
          noteType: "obs",
          note: "24 km’lik yürüyüşün final kısmında dere geçişi ve su kenarıyla karşılaştık. Havanın temiz olması motivasyonumuzu arttırdı. Zorlu yolculuğun ardından bitiş noktasına başarıyla ulaştık.",
          photos: makePhotos(3, 4, 5)
        }
      ]
    }
  ];

  const ALL_SEGMENTS = DAYS.flatMap((d) => d.segments);
  const PARTICIPANTS = ["Tümü", "Enes", "Ege", "Neslihan", "Şevval", "Yiğit Aras", "Naz"];
  let activeParticipant = "Tümü";

  function dayColor(day) {
    return day === 2 ? "#1f5fbf" : "#c23b2b";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ---------- RENDER CHARTS (PURE SVG) ---------- */
  function renderLineChart(containerId, values, unit, color, yMin, yMax) {
    const el = document.getElementById(containerId);
    const W = 560, H = 235;
    const pad = { top: 20, right: 20, bottom: 42, left: 48 };
    const cw = W - pad.left - pad.right;
    const ch = H - pad.top - pad.bottom;

    const xOf = (i) => pad.left + (i / (values.length - 1)) * cw;
    const yOf = (v) => pad.top + ch - ((v - yMin) / (yMax - yMin)) * ch;

    const pts = values.map((d, i) => `${xOf(i).toFixed(1)},${yOf(d.val).toFixed(1)}`);
    const areaPts = [
      `${xOf(0).toFixed(1)},${(pad.top + ch).toFixed(1)}`,
      ...pts,
      `${xOf(values.length - 1).toFixed(1)},${(pad.top + ch).toFixed(1)}`
    ].join(" ");

    const ticks = 4;
    let gridLines = "";
    for (let t = 0; t <= ticks; t++) {
      const val = yMin + ((yMax - yMin) * t) / ticks;
      const y = yOf(val).toFixed(1);
      gridLines += `
        <line x1="${pad.left}" y1="${y}" x2="${W - pad.right}" y2="${y}" stroke="#e3dfd3" stroke-dasharray="3,3" />
        <text x="${pad.left - 8}" y="${Number(y) + 4}" text-anchor="end" font-size="11" fill="#5d6a62">${Math.round(val)}</text>
      `;
    }

    // Day boundary shading
    const d1x = xOf(3.5).toFixed(1);
    const d2x = xOf(7.5).toFixed(1);
    const dayBands = `
      <rect x="${pad.left}" y="${pad.top}" width="${d1x - pad.left}" height="${ch}" fill="rgba(194,59,43,0.04)" />
      <rect x="${d1x}" y="${pad.top}" width="${d2x - d1x}" height="${ch}" fill="rgba(31,95,191,0.04)" />
      <rect x="${d2x}" y="${pad.top}" width="${W - pad.right - d2x}" height="${ch}" fill="rgba(194,59,43,0.04)" />
      <line x1="${d1x}" y1="${pad.top}" x2="${d1x}" y2="${pad.top + ch}" stroke="#d1cec2" stroke-width="1" />
      <line x1="${d2x}" y1="${pad.top}" x2="${d2x}" y2="${pad.top + ch}" stroke="#d1cec2" stroke-width="1" />
      <text x="${(pad.left + Number(d1x)) / 2}" y="${pad.top + 13}" text-anchor="middle" font-size="10" font-weight="700" fill="#c23b2b">1. GÜN</text>
      <text x="${(Number(d1x) + Number(d2x)) / 2}" y="${pad.top + 13}" text-anchor="middle" font-size="10" font-weight="700" fill="#1f5fbf">2. GÜN</text>
      <text x="${(Number(d2x) + (W - pad.right)) / 2}" y="${pad.top + 13}" text-anchor="middle" font-size="10" font-weight="700" fill="#c23b2b">3. GÜN</text>
    `;

    const xLabels = values
      .map((d, i) => {
        const x = xOf(i).toFixed(1);
        return `<text x="${x}" y="${H - 18}" text-anchor="middle" font-size="9.5" fill="#5d6a62">${d.short}</text>`;
      })
      .join("");

    const dots = values
      .map((d, i) => {
        const cx = xOf(i).toFixed(1);
        const cy = yOf(d.val).toFixed(1);
        return `<circle class="chart-dot" cx="${cx}" cy="${cy}" r="5" fill="${dayColor(d.day)}" stroke="#fff" stroke-width="2"
          style="cursor:pointer"
          data-tip="${escapeHtml(`${d.day}. Gün • ${d.range} (${d.person})<br><strong>${d.val} ${unit}</strong>`)}" />`;
      })
      .join("");

    el.innerHTML = `
      <svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${unit} grafiği">
        ${dayBands}
        ${gridLines}
        <polygon points="${areaPts}" fill="${color}" fill-opacity="0.12" />
        <polyline points="${pts.join(" ")}" fill="none" stroke="${color}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" />
        ${xLabels}
        ${dots}
        <text x="${W / 2}" y="${H - 3}" text-anchor="middle" font-size="10" fill="#6f7c74">(0–24 km)</text>
      </svg>
    `;
  }

  function bindChartTooltips() {
    const tooltip = document.getElementById("chartTooltip");
    document.querySelectorAll(".chart-dot").forEach((dot) => {
      dot.addEventListener("mouseenter", (e) => {
        tooltip.innerHTML = dot.dataset.tip;
        tooltip.style.opacity = "1";
        tooltip.style.left = `${e.clientX}px`;
        tooltip.style.top = `${e.clientY}px`;
      });
      dot.addEventListener("mousemove", (e) => {
        tooltip.style.left = `${e.clientX}px`;
        tooltip.style.top = `${e.clientY}px`;
      });
      dot.addEventListener("mouseleave", () => {
        tooltip.style.opacity = "0";
      });
    });
  }

  /* ---------- RENDER FILTERS ---------- */
  function renderParticipantFilters() {
    const bar = document.getElementById("participantFilterBar");
    PARTICIPANTS.forEach((name) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip" + (name === "Tümü" ? " active" : "");
      btn.textContent = name === "Tümü" ? "Tümü" : name;
      btn.addEventListener("click", () => {
        activeParticipant = name;
        bar.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
        btn.classList.add("active");
        applyParticipantFilter();
      });
      bar.appendChild(btn);
    });
  }

  function applyParticipantFilter() {
    document.querySelectorAll(".seg-card").forEach((card) => {
      const match = activeParticipant === "Tümü" || card.dataset.person === activeParticipant;
      card.classList.toggle("hidden", !match);
    });
  }

  /* ---------- RENDER DAYS & SEGMENTS ---------- */
  function renderDays() {
    const container = document.getElementById("daysContainer");
    container.innerHTML = "";

    DAYS.forEach((dayObj) => {
      const section = document.createElement("section");
      section.className = `day-block day-${dayObj.day}`;
      section.id = `gun-${dayObj.day}`;

      const dayMaps = MAP_SHEETS.filter((m) => m.day === dayObj.day);

      const stripSegs = dayObj.segments
        .map(
          (s) => `
          <div class="strip-seg">
            <strong>${s.range}</strong>
            <span>${escapeHtml(s.person)}</span>
          </div>`
        )
        .join("");

      const mapPills = dayMaps
        .map(
          (m) => `<button type="button" class="map-pill-btn" data-open-map="${m.id}" title="${escapeHtml(m.kmRange)}">${m.id}</button>`
        )
        .join("");

      const segCards = dayObj.segments
        .map((s) => {
          const displayNote = s.note;
          let badgeClass = "tag-verified";
          let badgeText = "Katılımcı Görüşü";
          let boxClass = "note-box verified-note";

          const mapChips = s.maps
            .map((mid) => `<button type="button" class="map-chip" data-open-map="${mid}">🗺 ${mid}</button>`)
            .join("");

          const photosHtml = s.photos
            .map(
              (src, idx) => `
              <div class="photo-thumb" data-seg-id="${s.id}" data-photo-idx="${idx}" title="Büyütmek için tıklayın">
                <img src="${src}" alt="${escapeHtml(`${dayObj.day}. Gün ${s.range} - ${s.person} Fotoğraf ${idx + 1}`)}" loading="lazy">
                <span class="photo-index">${idx + 1}/${s.photos.length}</span>
              </div>`
            )
            .join("");

          return `
            <article class="seg-card" data-seg-id="${s.id}" data-person="${escapeHtml(s.person)}">
              <div class="seg-head">
                <div class="seg-head-left">
                  <span class="km-badge">${s.range}</span>
                  <div class="person-info">
                    <span class="person-label">Sorumlu Kişi • Toplam ${s.cumRange}</span>
                    <span class="person-name">${escapeHtml(s.person)}</span>
                  </div>
                </div>
                <div class="metrics-row">
                  <div class="metric-pill">
                    <span class="metric-icon" aria-hidden="true">⛰</span>
                    <div class="metric-text">
                      <span class="metric-val">${s.elevation} m</span>
                      <span class="metric-lbl">Rakım</span>
                    </div>
                  </div>
                  <div class="metric-pill">
                    <span class="metric-icon" aria-hidden="true">🌡</span>
                    <div class="metric-text">
                      <span class="metric-val">${s.pressure} hPa</span>
                      <span class="metric-lbl">Basınç</span>
                    </div>
                  </div>
                  <div class="metric-pill">
                    <span class="metric-icon" aria-hidden="true">📷</span>
                    <div class="metric-text">
                      <span class="metric-val">${s.photos.length}</span>
                      <span class="metric-lbl">Fotoğraf</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="seg-body">
                <div class="seg-meta-line">
                  <strong>Harita Konumu:</strong>
                  ${mapChips}
                </div>

                <div class="${boxClass}" id="note-box-${s.id}">
                  <div class="note-box-header">
                    <span class="note-tag ${badgeClass}" id="note-tag-${s.id}">${badgeText}</span>
                  </div>
                  <p class="note-text" id="note-text-${s.id}">${escapeHtml(displayNote)}</p>
                </div>

                <div class="photo-grid">${photosHtml}</div>
              </div>
            </article>
          `;
        })
        .join("");

      section.innerHTML = `
        <div class="day-banner day-${dayObj.day}">
          <div class="day-banner-top">
            <div>
              <h2>${escapeHtml(dayObj.title)}</h2>
              <div class="day-route-text">${escapeHtml(dayObj.startEnd)}</div>
            </div>
            <div class="day-meta-pills">
              <span class="meta-pill">8 km</span>
              <span class="meta-pill">${escapeHtml(dayObj.weather)}</span>
              <span class="meta-pill">${dayMaps.length} Harita</span>
            </div>
          </div>

          <div class="route-strip-wrap">
            <div class="route-strip-title">Günlük Görev Dağılımı</div>
            <div class="route-strip">${stripSegs}</div>
            <div class="strip-maps">
              <span class="strip-maps-label">Haritayı aç:</span>
              ${mapPills}
            </div>
          </div>
        </div>
        <div class="segments-grid">${segCards}</div>
      `;

      container.appendChild(section);
    });
  }

  /* ---------- RENDER MAPS GALLERY ---------- */
  function renderMapsGallery() {
    const grid = document.getElementById("mapsGrid");
    grid.innerHTML = MAP_SHEETS.map(
      (m) => `
      <div class="map-card" data-map-day="${m.day}" data-open-map="${m.id}">
        <img src="${m.file}" alt="Çiftlikköy Harita Paftası ${m.id}" loading="lazy">
        <div class="map-card-body">
          <div class="map-card-top">
            <span class="map-card-title">${m.id} (${m.day}. Gün)</span>
            <span class="map-km-badge d${m.day}">${escapeHtml(m.kmRange)}</span>
          </div>
        </div>
      </div>`
    ).join("");

    document.querySelectorAll("#mapFilterBar .chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#mapFilterBar .chip").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const val = btn.dataset.mapDay;
        document.querySelectorAll(".map-card").forEach((card) => {
          card.classList.toggle("hidden", val !== "all" && card.dataset.mapDay !== val);
        });
      });
    });
  }

  /* ---------- RENDER SUMMARY TABLE ---------- */
  function renderSummaryTable() {
    const tbody = document.getElementById("summaryTableBody");
    tbody.innerHTML = ALL_SEGMENTS.map(
      (s) => `
      <tr>
        <td><span class="day-dot d${s.day}"></span><strong>${s.day}. Gün</strong></td>
        <td>${s.range}</td>
        <td>${s.cumRange}</td>
        <td><strong>${escapeHtml(s.person)}</strong></td>
        <td>${s.maps.join(", ")}</td>
        <td>${s.elevation} m</td>
        <td>${s.pressure} hPa</td>
        <td>${s.photos.length} adet</td>
      </tr>`
    ).join("");
  }

  /* ---------- LIGHTBOX ---------- */
  let lbItems = [];
  let lbIdx = 0;
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCap = document.getElementById("lbCaption");

  function openLightbox(items, index) {
    lbItems = items;
    lbIdx = index;
    updateLightbox();
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lb.classList.remove("open");
    document.body.style.overflow = "";
  }

  function updateLightbox() {
    if (!lbItems.length) return;
    const item = lbItems[lbIdx];
    lbImg.src = item.src;
    lbImg.alt = item.caption;
    lbCap.textContent = `${item.caption} (${lbIdx + 1} / ${lbItems.length})`;
  }

  function stepLightbox(delta) {
    if (!lbItems.length) return;
    lbIdx = (lbIdx + delta + lbItems.length) % lbItems.length;
    updateLightbox();
  }

  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  document.getElementById("lbPrev").addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lbNext").addEventListener("click", () => stepLightbox(1));
  lb.addEventListener("click", (e) => {
    if (e.target === lb) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  /* ---------- DELEGATED CLICKS (PHOTOS, MAPS, NOTE EDITOR) ---------- */
  document.addEventListener("click", (e) => {
    const mapTrigger = e.target.closest("[data-open-map]");
    if (mapTrigger) {
      const id = mapTrigger.dataset.openMap;
      const idx = MAP_SHEETS.findIndex((m) => m.id === id);
      if (idx >= 0) {
        const items = MAP_SHEETS.map((m) => ({
          src: m.file,
          caption: `${m.id} (${m.day}. Gün) • ${m.kmRange}`
        }));
        openLightbox(items, idx);
      }
      return;
    }

    const photoThumb = e.target.closest(".photo-thumb");
    if (photoThumb) {
      const segId = photoThumb.dataset.segId;
      const pIdx = Number(photoThumb.dataset.photoIdx);
      const seg = ALL_SEGMENTS.find((s) => s.id === segId);
      if (seg) {
        const items = seg.photos.map((src, i) => ({
          src,
          caption: `${seg.day}. Gün • ${seg.range} (${seg.person}) • Rakım: ${seg.elevation} m • Basınç: ${seg.pressure} hPa`
        }));
        openLightbox(items, pIdx);
      }
      return;
    }
  });

  /* ---------- INIT ---------- */
  const totalPhotos = ALL_SEGMENTS.reduce((sum, s) => sum + s.photos.length, 0);
  document.getElementById("statPhotos").textContent = String(totalPhotos);

  renderLineChart(
    "elevationChart",
    ALL_SEGMENTS.map((s) => ({ day: s.day, range: s.range, short: s.range.replace(" km", ""), person: s.person, val: s.elevation })),
    "m",
    "#2d5a45",
    20,
    110
  );

  renderLineChart(
    "pressureChart",
    ALL_SEGMENTS.map((s) => ({ day: s.day, range: s.range, short: s.range.replace(" km", ""), person: s.person, val: s.pressure })),
    "hPa",
    "#1f5fbf",
    992,
    1020
  );

  bindChartTooltips();
  renderParticipantFilters();
  renderDays();
  renderMapsGallery();
  renderSummaryTable();

  /* ---------- STICKY NAV ACTIVE STATE ---------- */
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = Array.from(navLinks)
    .map((l) => document.querySelector(l.getAttribute("href")))
    .filter(Boolean);

  function setActiveNav(id) {
    navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${id}`));
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const targetId = link.getAttribute("href").slice(1);
      setActiveNav(targetId);
    });
  });

  window.addEventListener("scroll", () => {
    const y = window.scrollY + 120;
    let current = sections[0];
    for (const sec of sections) {
      if (sec.offsetTop <= y) current = sec;
    }
    if (current) {
      setActiveNav(current.id);
    }
  });
})();
