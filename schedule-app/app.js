const STORAGE_KEY = "univ_schedule_tasks_v1";
const STOCK_CACHE_KEY = "sbg_last_price_v4";
const FOOTBALL_CACHE_KEY = "football_clubs_cache_v7";

// 保有株設定：ソフトバンクグループ (9984)
const HOLDING_STOCK = {
  ticker: "9984.T",
  stooqTicker: "9984.jp",
  avgCost: 3420,
  shares: 100,
  fallbackPrice: 3169,
  fallbackLabel: "直近終値ベース"
};

const FALLBACK_CLOSES = [3380, 3350, 3410, 3390, 3340, 3290, 3310, 3260, 3220, 3240, 3195, 3169];

// フォロー対象7クラブ設定（視認性の良い英語短縮名）
const FOLLOWED_CLUBS = [
  { code: "LIV", displayName: "Liverpool", league: "PL", espnLeague: "eng.1", espnId: "364", aliases: ["Liverpool", "LIV"] },
  { code: "CRY", displayName: "C. Palace", league: "PL", espnLeague: "eng.1", espnId: "384", aliases: ["Crystal Palace", "CRY"] },
  { code: "LEE", displayName: "Leeds", league: "PL", espnLeague: "eng.1", espnId: "357", aliases: ["Leeds United", "Leeds", "LEE"] },
  { code: "AVL", displayName: "Aston Villa", league: "PL", espnLeague: "eng.1", espnId: "362", aliases: ["Aston Villa", "AVL"] },
  { code: "RSO", displayName: "R. Sociedad", league: "LAL", espnLeague: "esp.1", espnId: "89", aliases: ["Real Sociedad", "RSO"] },
  { code: "MON", displayName: "Monaco", league: "FL1", espnLeague: "fra.1", espnId: "174", aliases: ["AS Monaco", "Monaco", "MON"] },
  { code: "LIL", displayName: "Lille", league: "FL1", espnLeague: "fra.1", espnId: "166", aliases: ["Lille", "LOSC Lille", "LIL"] }
];

// 対戦相手の英語短縮名マップ
const TEAM_READABLE_MAP = {
  "arsenal": "Arsenal",
  "aston villa": "Aston Villa",
  "afc bournemouth": "Bournemouth",
  "bournemouth": "Bournemouth",
  "brentford": "Brentford",
  "brighton": "Brighton",
  "brighton & hove albion": "Brighton",
  "burnley": "Burnley",
  "chelsea": "Chelsea",
  "crystal palace": "C. Palace",
  "everton": "Everton",
  "fulham": "Fulham",
  "ipswich": "Ipswich",
  "ipswich town": "Ipswich",
  "leeds": "Leeds",
  "leeds united": "Leeds",
  "leicester": "Leicester",
  "leicester city": "Leicester",
  "liverpool": "Liverpool",
  "luton": "Luton",
  "manchester city": "Man City",
  "man city": "Man City",
  "manchester united": "Man Utd",
  "man united": "Man Utd",
  "newcastle": "Newcastle",
  "newcastle united": "Newcastle",
  "nottingham forest": "Nott'm Forest",
  "sheffield united": "Sheff Utd",
  "southampton": "Southampton",
  "sunderland": "Sunderland",
  "tottenham": "Tottenham",
  "tottenham hotspur": "Tottenham",
  "west ham": "West Ham",
  "west ham united": "West Ham",
  "wolverhampton": "Wolves",
  "wolves": "Wolves",
  "wolverhampton wanderers": "Wolves",
  "athletic club": "Athletic",
  "athletic bilbao": "Athletic",
  "atletico madrid": "Atlético",
  "atlético madrid": "Atlético",
  "barcelona": "Barcelona",
  "fc barcelona": "Barcelona",
  "celta vigo": "Celta Vigo",
  "deportivo alaves": "Alavés",
  "alaves": "Alavés",
  "espanyol": "Espanyol",
  "getafe": "Getafe",
  "girona": "Girona",
  "las palmas": "Las Palmas",
  "leganes": "Leganés",
  "mallorca": "Mallorca",
  "osasuna": "Osasuna",
  "rayo vallecano": "Rayo",
  "real betis": "Real Betis",
  "real madrid": "Real Madrid",
  "real sociedad": "R. Sociedad",
  "real valladolid": "Valladolid",
  "sevilla": "Sevilla",
  "valencia": "Valencia",
  "villarreal": "Villarreal",
  "angers": "Angers",
  "auxerre": "Auxerre",
  "brest": "Brest",
  "stade brestois": "Brest",
  "le havre": "Le Havre",
  "lens": "Lens",
  "rc lens": "Lens",
  "lille": "Lille",
  "losc lille": "Lille",
  "lyon": "Lyon",
  "olympique lyonnais": "Lyon",
  "marseille": "Marseille",
  "olympique de marseille": "Marseille",
  "monaco": "Monaco",
  "as monaco": "Monaco",
  "montpellier": "Montpellier",
  "nantes": "Nantes",
  "fc nantes": "Nantes",
  "nice": "Nice",
  "ogc nice": "Nice",
  "paris saint-germain": "PSG",
  "psg": "PSG",
  "reims": "Reims",
  "stade de reims": "Reims",
  "rennes": "Rennes",
  "stade rennais": "Rennes",
  "saint-etienne": "St-Étienne",
  "strasbourg": "Strasbourg",
  "toulouse": "Toulouse",
  "bayern munich": "Bayern",
  "fc bayern münchen": "Bayern",
  "borussia dortmund": "Dortmund",
  "bayer leverkusen": "Leverkusen",
  "rb leipzig": "Leipzig",
  "inter": "Inter",
  "internazionale": "Inter",
  "ac milan": "AC Milan",
  "juventus": "Juventus",
  "atalanta": "Atalanta",
  "bologna": "Bologna",
  "sporting cp": "Sporting",
  "benfica": "Benfica",
  "porto": "Porto",
  "psv": "PSV",
  "psv eindhoven": "PSV",
  "feyenoord": "Feyenoord",
  "ajax": "Ajax",
  "celtic": "Celtic",
  "club brugge": "Club Brugge",
  "shakhtar donetsk": "Shakhtar",
  "red bull salzburg": "Salzburg",
  "sparta prague": "Sparta Praha",
  "sturm graz": "Sturm Graz",
  "red star belgrade": "Crvena Zvezda",
  "dinamo zagreb": "Dinamo Zagreb",
  "slovan bratislava": "Slovan",
  "young boys": "Young Boys"
};

function toReadableTeamName(teamObj) {
  if (!teamObj) return "TBD";
  const candidates = [teamObj.displayName, teamObj.shortDisplayName, teamObj.name]
    .filter(Boolean)
    .map((s) => s.toLowerCase().trim());

  for (const name of candidates) {
    if (TEAM_READABLE_MAP[name]) return TEAM_READABLE_MAP[name];
    for (const [key, label] of Object.entries(TEAM_READABLE_MAP)) {
      if (name.includes(key)) return label;
    }
  }
  return teamObj.shortDisplayName || teamObj.displayName || teamObj.abbreviation || "TBD";
}

function detectCompetitionCode(ev, defaultLeague) {
  const rawTexts = [
    ev?.league?.abbreviation,
    ev?.league?.shortName,
    ev?.league?.name,
    ev?.league?.slug,
    ev?.season?.displayName,
    ev?.season?.slug,
    ev?.competitions?.[0]?.notes?.[0]?.headline
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  if (rawTexts.includes("champions league") || rawTexts.includes("uefa.champions")) return "CL";
  if (rawTexts.includes("europa league") || rawTexts.includes("uefa.europa")) return "EL";
  if (rawTexts.includes("conference league") || rawTexts.includes("uefa.europa.conf")) return "ECL";
  if (rawTexts.includes("fa cup") || rawTexts.includes("eng.fa")) return "FA";
  if (rawTexts.includes("efl cup") || rawTexts.includes("carabao") || rawTexts.includes("eng.league_cup")) return "EFL";
  if (rawTexts.includes("premier league") || rawTexts.includes("eng.1")) return "PL";
  if (rawTexts.includes("copa del rey") || rawTexts.includes("esp.copa_del_rey")) return "CDR";
  if (rawTexts.includes("laliga") || rawTexts.includes("la liga") || rawTexts.includes("esp.1")) return "LAL";
  if (rawTexts.includes("coupe de france") || rawTexts.includes("fra.coupe_de_france")) return "CDF";
  if (rawTexts.includes("ligue 1") || rawTexts.includes("fra.1")) return "FL1";

  return defaultLeague || "";
}

// 東急池上線 御嶽山駅（IK10）公式標準時刻表・五反田行き（「ゆ」雪が谷大塚止まりは除外）
const ONTAKESAN_TIMETABLE = {
  weekday: [
    "05:12", "05:24", "05:41", "05:52",
    "06:07", "06:18", "06:28", "06:38", "06:45", "06:51", "06:57",
    "07:04", "07:10", "07:16", "07:22", "07:27", "07:32", "07:37", "07:42", "07:46", "07:49", "07:54", "07:57",
    "08:01", "08:04", "08:09", "08:12", "08:16", "08:19", "08:24", "08:27", "08:30", "08:33", "08:37", "08:41", "08:45", "08:48", "08:52", "08:56", "08:59",
    "09:02", "09:06", "09:09", "09:13", "09:16", "09:20", "09:23", "09:27", "09:30", "09:34", "09:39", "09:46", "09:52",
    "10:00", "10:07", "10:15", "10:23", "10:31", "10:38", "10:46", "10:53",
    "11:01", "11:08", "11:16", "11:23", "11:31", "11:38", "11:46", "11:53",
    "12:01", "12:08", "12:16", "12:23", "12:31", "12:38", "12:46", "12:53",
    "13:01", "13:08", "13:16", "13:23", "13:31", "13:38", "13:46", "13:53",
    "14:01", "14:08", "14:16", "14:23", "14:31", "14:38", "14:46", "14:53",
    "15:01", "15:08", "15:16", "15:23", "15:31", "15:38", "15:46", "15:53", "15:59",
    "16:06", "16:12", "16:18", "16:24", "16:30", "16:36", "16:42", "16:48", "16:54",
    "17:00", "17:06", "17:12", "17:17", "17:22", "17:29", "17:34", "17:39", "17:44", "17:49", "17:54", "17:59",
    "18:03", "18:07", "18:11", "18:15", "18:19", "18:24", "18:27", "18:32", "18:35", "18:40", "18:43", "18:48", "18:52", "18:56",
    "19:00", "19:04", "19:09", "19:13", "19:17", "19:21", "19:25", "19:32", "19:35", "19:41", "19:45", "19:50", "19:54", "19:59",
    "20:04", "20:11", "20:16", "20:21", "20:31", "20:34", "20:39", "20:44", "20:50", "20:56",
    "21:02", "21:08", "21:14", "21:23", "21:30", "21:38", "21:45", "21:52",
    "22:00", "22:07", "22:15", "22:22", "22:29", "22:37", "22:44", "22:52", "22:59",
    "23:07", "23:14", "23:22", "23:29", "23:37", "23:45", "23:53",
    "00:03", "00:13", "00:30"
  ],
  weekend: [
    "05:12", "05:24", "05:36", "05:43", "05:56",
    "06:06", "06:18", "06:30", "06:42", "06:50", "06:59",
    "07:08", "07:15", "07:21", "07:27", "07:33", "07:39", "07:45", "07:50", "07:56",
    "08:02", "08:08", "08:14", "08:20", "08:26", "08:32", "08:38", "08:44", "08:50", "08:56",
    "09:02", "09:08", "09:14", "09:20", "09:26", "09:32", "09:38", "09:44", "09:50", "09:56",
    "10:02", "10:08", "10:14", "10:20", "10:26", "10:32", "10:38", "10:44", "10:50", "10:56",
    "11:02", "11:08", "11:14", "11:20", "11:26", "11:32", "11:38", "11:44", "11:50", "11:56",
    "12:02", "12:08", "12:14", "12:20", "12:26", "12:32", "12:38", "12:44", "12:50", "12:56",
    "13:02", "13:08", "13:14", "13:20", "13:26", "13:32", "13:38", "13:44", "13:50", "13:56",
    "14:02", "14:08", "14:14", "14:20", "14:26", "14:32", "14:38", "14:44", "14:50", "14:56",
    "15:02", "15:08", "15:14", "15:20", "15:26", "15:32", "15:38", "15:44", "15:50", "15:56",
    "16:02", "16:08", "16:14", "16:20", "16:26", "16:32", "16:38", "16:44", "16:50", "16:56",
    "17:02", "17:08", "17:14", "17:20", "17:26", "17:32", "17:38", "17:44", "17:50", "17:56",
    "18:02", "18:08", "18:14", "18:19", "18:27", "18:33", "18:39", "18:48", "18:54",
    "19:00", "19:07", "19:15", "19:21", "19:28", "19:35", "19:43", "19:49", "19:55",
    "20:02", "20:09", "20:16", "20:23", "20:31", "20:38", "20:46", "20:53",
    "21:01", "21:09", "21:17", "21:25", "21:33", "21:41", "21:49", "21:57",
    "22:05", "22:13", "22:22", "22:31", "22:41", "22:49", "22:58",
    "23:08", "23:17", "23:26", "23:37", "23:48", "23:59",
    "00:10", "00:30"
  ]
};

const EXCLUDE_WITHIN_MINUTES = 3;

let tasks = loadTasks();
let selectedDateStr = null;
let wakeLock = null;
let footballDataMap = loadFootballCache();

// DOM要素（存在するものだけ安全に取得）
const tasksListEl = document.getElementById("tasks-list");
const tasksListTitleEl = document.getElementById("tasks-list-title");
const showCompletedCheckbox = document.getElementById("show-completed-checkbox");
const resetFilterBtn = document.getElementById("reset-filter-btn");
const taskModal = document.getElementById("task-modal");
const taskForm = document.getElementById("task-form");
const footballModal = document.getElementById("football-modal");
const footballForm = document.getElementById("football-form");

// ====== 1. ヘッダー時計＆御嶽山駅カウントダウン ======
function updateHeaderClockAndTrains() {
  const now = new Date();
  const weekNames = ["日", "月", "火", "水", "木", "金", "土"];
  const pad = (n) => String(n).padStart(2, "0");

  const clockEl = document.getElementById("header-clock");
  if (clockEl) {
    clockEl.textContent =
      `${now.getMonth() + 1}/${now.getDate()}(${weekNames[now.getDay()]}) ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  }

  const isWeekend = now.getDay() === 0 || now.getDay() === 6;
  const diaBadgeEl = document.getElementById("train-dia-badge");
  if (diaBadgeEl) {
    diaBadgeEl.textContent = isWeekend ? "土休日ダイヤ" : "平日ダイヤ";
  }

  const list = isWeekend ? ONTAKESAN_TIMETABLE.weekend : ONTAKESAN_TIMETABLE.weekday;
  const minTargetTime = new Date(now.getTime() + EXCLUDE_WITHIN_MINUTES * 60 * 1000);

  const upcoming = [];
  list.forEach((timeStr) => {
    const [hh, mm] = timeStr.split(":").map(Number);
    const dep = new Date(now);
    if (hh < 4) {
      dep.setDate(dep.getDate() + 1);
    }
    dep.setHours(hh, mm, 0, 0);
    if (dep > minTargetTime) {
      upcoming.push({ timeStr, dep });
    }
  });

  const slot1 = document.getElementById("train-slot-1");
  const dep1El = document.getElementById("train-1-dep");
  const cd1El = document.getElementById("train-1-cd");
  const dep2El = document.getElementById("train-2-dep");
  const cd2El = document.getElementById("train-2-cd");
  const followEl = document.getElementById("following-trains");

  if (!dep1El || !cd1El || !dep2El || !cd2El || !followEl) return;

  if (upcoming.length === 0) {
    dep1El.textContent = "終電終了";
    cd1El.textContent = "本日の運転終了";
    if (slot1) slot1.classList.remove("hurry");
    dep2El.textContent = "始発 05:12 発";
    cd2El.textContent = "--";
    followEl.textContent = "3本目：--";
    return;
  }

  const t1 = upcoming[0];
  const diff1 = Math.floor((t1.dep - now) / 1000);
  const mins1 = Math.floor(diff1 / 60);
  const secs1 = diff1 % 60;

  dep1El.textContent = `${t1.timeStr} 発`;
  cd1El.textContent = `あと ${mins1}分${pad(secs1)}秒`;

  if (slot1) {
    if (mins1 <= 6) {
      slot1.classList.add("hurry");
    } else {
      slot1.classList.remove("hurry");
    }
  }

  if (upcoming[1]) {
    const t2 = upcoming[1];
    const diff2 = Math.floor((t2.dep - now) / 1000);
    const mins2 = Math.floor(diff2 / 60);
    const secs2 = diff2 % 60;
    dep2El.textContent = `${t2.timeStr} 発`;
    cd2El.textContent = `あと ${mins2}分${pad(secs2)}秒`;
  } else {
    dep2El.textContent = "終電終了";
    cd2El.textContent = "--";
  }

  followEl.textContent = upcoming[2] ? `3本目：${upcoming[2].timeStr} 発` : "3本目：本日の運転終了";
}

// ====== 2. 保有株トラッカー ======
function getSavedStock() {
  const keys = [STOCK_CACHE_KEY, "sbg_last_price_v3", "sbg_last_price_v2", "sbg_last_price_v1"];
  for (const key of keys) {
    const raw = localStorage.getItem(key);
    if (!raw) continue;
    try {
      const parsed = JSON.parse(raw);
      if (parsed && Number(parsed.price) > 0) {
        return {
          price: Number(parsed.price),
          label: parsed.label || HOLDING_STOCK.fallbackLabel,
          closes: (Array.isArray(parsed.closes) && parsed.closes.length >= 2) ? parsed.closes : FALLBACK_CLOSES
        };
      }
    } catch (e) {}
  }
  return {
    price: HOLDING_STOCK.fallbackPrice,
    label: HOLDING_STOCK.fallbackLabel,
    closes: FALLBACK_CLOSES
  };
}

function renderStockDisplay(price, label, saveToStorage = true, closes = null) {
  const currentPriceEl = document.getElementById("stock-current-price");
  const plBadgeEl = document.getElementById("stock-pl-badge");
  const plYenEl = document.getElementById("stock-pl-yen");
  const plPctEl = document.getElementById("stock-pl-pct");
  const totalValEl = document.getElementById("stock-total-val");
  const statusEl = document.getElementById("stock-status");

  const validPrice = Number(price) > 0 ? Number(price) : HOLDING_STOCK.fallbackPrice;
  const costTotal = HOLDING_STOCK.avgCost * HOLDING_STOCK.shares;
  const currentTotal = Math.round(validPrice * HOLDING_STOCK.shares);
  const diffYen = currentTotal - costTotal;
  const diffPct = ((validPrice - HOLDING_STOCK.avgCost) / HOLDING_STOCK.avgCost) * 100;

  const sign = diffYen > 0 ? "+" : "";
  if (currentPriceEl) currentPriceEl.textContent = `${Math.round(validPrice).toLocaleString()} 円`;
  if (totalValEl) totalValEl.textContent = `${currentTotal.toLocaleString()} 円`;
  if (plYenEl) plYenEl.textContent = `${sign}${diffYen.toLocaleString()} 円`;
  if (plPctEl) plPctEl.textContent = `(${sign}${diffPct.toFixed(2)}%)`;

  if (plBadgeEl) {
    plBadgeEl.classList.remove("plus", "minus", "neutral");
    if (diffYen > 0) {
      plBadgeEl.classList.add("plus");
    } else if (diffYen < 0) {
      plBadgeEl.classList.add("minus");
    } else {
      plBadgeEl.classList.add("neutral");
    }
  }

  if (statusEl) statusEl.textContent = label;
  if (saveToStorage) {
    localStorage.setItem(STOCK_CACHE_KEY, JSON.stringify({
      price: validPrice,
      label,
      closes: closes || FALLBACK_CLOSES
    }));
  }
}

function renderStockChart(closes, isPlus) {
  const svg = document.getElementById("stock-sparkline");
  if (!svg) return;
  const series = (Array.isArray(closes) && closes.length >= 2) ? closes : FALLBACK_CLOSES;

  const min = Math.min(...series);
  const max = Math.max(...series);
  const range = max - min || 1;
  const w = 220;
  const h = 42;
  const padY = 3;

  const maxEl = document.getElementById("chart-max-val");
  const minEl = document.getElementById("chart-min-val");
  if (maxEl) maxEl.textContent = Math.round(max).toLocaleString();
  if (minEl) minEl.textContent = Math.round(min).toLocaleString();

  const points = series.map((val, idx) => {
    const x = (idx / (series.length - 1)) * w;
    const y = h - padY - ((val - min) / range) * (h - padY * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const color = isPlus ? "#15803d" : "#d11a2a";
  const areaPoints = `0,${h} ${points.join(" ")} ${w},${h}`;

  svg.innerHTML = `
    <line x1="0" y1="${h / 2}" x2="${w}" y2="${h / 2}" stroke="#cbd5e1" stroke-width="0.8" stroke-dasharray="3,3" />
    <polygon points="${areaPoints}" fill="${color}" fill-opacity="0.15" />
    <polyline fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${points.join(" ")}" />
  `;
}

async function fetchStockPriceFromSources() {
  const proxies = [
    (u) => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
    (u) => `https://corsproxy.io/?${encodeURIComponent(u)}`
  ];

  const yahooUrl = `https://query1.finance.yahoo.com/v8/finance/chart/${HOLDING_STOCK.ticker}?interval=1d&range=1mo`;
  for (const buildProxy of proxies) {
    try {
      const res = await fetch(buildProxy(yahooUrl));
      if (!res.ok) continue;
      const data = await res.json();
      const result = data?.chart?.result?.[0];
      if (!result) continue;
      const meta = result.meta || {};
      const rawCloses = result.indicators?.quote?.[0]?.close || [];
      const closes = rawCloses.filter((v) => v != null && !isNaN(v));
      let price = meta.regularMarketPrice || meta.previousClose || meta.chartPreviousClose;
      if (!price && closes.length > 0) price = closes[closes.length - 1];
      if (price && !isNaN(price) && price > 0) {
        return { price: Number(price), closes };
      }
    } catch (e) {}
  }

  return null;
}

async function fetchSoftBankStock() {
  const saved = getSavedStock();
  renderStockDisplay(saved.price, `${saved.label}（確認中）`, false, saved.closes);
  renderStockChart(saved.closes, saved.price >= HOLDING_STOCK.avgCost);

  const fetched = await fetchStockPriceFromSources();

  if (fetched && fetched.price) {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    const label = `${now.getMonth() + 1}/${now.getDate()} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}更新`;
    const nextCloses = (fetched.closes && fetched.closes.length >= 2) ? fetched.closes : saved.closes;
    renderStockDisplay(fetched.price, label, true, nextCloses);
    renderStockChart(nextCloses, fetched.price >= HOLDING_STOCK.avgCost);
  } else {
    renderStockDisplay(saved.price, saved.label, false, saved.closes);
    renderStockChart(saved.closes, saved.price >= HOLDING_STOCK.avgCost);
  }
}

const refreshStockBtn = document.getElementById("refresh-stock-btn");
if (refreshStockBtn) {
  refreshStockBtn.addEventListener("click", fetchSoftBankStock);
}

// ====== 3. 東京の天気 ======
async function fetchTokyoWeather() {
  const gridEl = document.getElementById("weather-grid");
  const statusEl = document.getElementById("weather-status");
  if (!gridEl) return;

  // 今日と明日の2日分を取得
  const url =
    "https://api.open-meteo.com/v1/forecast?latitude=35.58&longitude=139.68&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,wind_speed_10m&wind_speed_unit=ms&timezone=Asia%2FTokyo&forecast_days=2";

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Weather fetch failed");
    const data = await res.json();
    const h = data.hourly;
    const now = new Date();
    const todayDate = now.getDate();

    gridEl.innerHTML = "";
    let count = 0;

    for (let i = 0; i < h.time.length; i++) {
      const slotDate = new Date(h.time[i]);
      const hour = slotDate.getHours();

      // 6:00, 9:00, 12:00, 15:00, 18:00, 21:00 の3時間ごとのみ対象
      if (hour < 6 || hour > 21 || hour % 3 !== 0) continue;

      // この枠の終了時刻（例：18:00枠なら21:00）を過ぎていたらスキップ
      const slotEnd = new Date(slotDate.getTime() + 3 * 60 * 60 * 1000);
      if (slotEnd <= now) continue;

      // 画面に収まりやすいよう最大8コマまで表示
      if (count >= 8) break;

      const slot = document.createElement("div");
      slot.className = "weather-slot";

      // 現在時刻が含まれる枠をハイライト
      const isCurrent = now >= slotDate && now < slotEnd;
      if (isCurrent) {
        slot.classList.add("current-hour");
      }

      const isTomorrow = slotDate.getDate() !== todayDate;
      const dayPrefix = isTomorrow ? "明 " : (isCurrent ? "今 " : "今日 ");

      const temp = Math.round(h.temperature_2m[i]);
      const pop = h.precipitation_probability[i];
      const hum = h.relative_humidity_2m[i];
      const wind = h.wind_speed_10m[i].toFixed(1);

      slot.innerHTML = `
        <div class="w-hour">${dayPrefix}${hour}:00</div>
        <div class="w-temp">${temp}°C</div>
        <div class="w-metrics">
          <span>降水 <strong>${pop}%</strong></span>
          <span>湿度 <strong>${hum}%</strong></span>
          <span>風量 <strong>${wind}m/s</strong></span>
        </div>
      `;
      gridEl.appendChild(slot);
      count++;
    }

    const pad = (n) => String(n).padStart(2, "0");
    if (statusEl) statusEl.textContent = `東京 ${pad(now.getHours())}:${pad(now.getMinutes())}更新`;
  } catch (e) {
    if (statusEl) statusEl.textContent = "オフライン";
    gridEl.innerHTML = `<div class="weather-loading">天気情報を取得できませんでした（ネット接続を確認してください）</div>`;
  }
}


// ====== 4. スリープ防止（Wake Lock API） ======
const wakeLockBtn = document.getElementById("wakelock-btn");
if (wakeLockBtn) {
  wakeLockBtn.addEventListener("click", async () => {
    if (!("wakeLock" in navigator)) {
      alert("このブラウザはスリープ防止機能に対応していません。端末の画面自動ロック設定を「なし」にしてください。");
      return;
    }
    try {
      if (wakeLock === null) {
        wakeLock = await navigator.wakeLock.request("screen");
        wakeLockBtn.textContent = "スリープ防止: ON";
        wakeLockBtn.classList.add("active");
        wakeLock.addEventListener("release", () => {
          wakeLock = null;
          wakeLockBtn.textContent = "スリープ防止: OFF";
          wakeLockBtn.classList.remove("active");
        });
      } else {
        await wakeLock.release();
        wakeLock = null;
      }
    } catch (err) {
      console.error(err);
    }
  });
}

// ====== 5. 課題管理 ======
function loadTasks() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch (e) {
      return [];
    }
  }
  const tomorrow = new Date(Date.now() + 20 * 60 * 60 * 1000);
  const nextWeek = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000);
  return [
    {
      id: "sample-1",
      subject: "サンプル科目",
      title: "課題の動作確認（右上の＋から追加できます）",
      deadline: toLocalDatetimeValue(tomorrow),
      memo: "チェックを入れると完了になります",
      completed: false
    },
    {
      id: "sample-2",
      subject: "文化人類学",
      title: "フィールドワーク事前メモ提出",
      deadline: toLocalDatetimeValue(nextWeek),
      memo: "",
      completed: false
    }
  ];
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function toLocalDatetimeValue(date) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function formatDisplayDeadline(deadlineStr) {
  const d = new Date(deadlineStr);
  const weekNames = ["日", "月", "火", "水", "木", "金", "土"];
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getMonth() + 1}/${d.getDate()}(${weekNames[d.getDay()]}) ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function getCountdownInfo(deadlineStr, completed) {
  if (completed) {
    return { text: "完了済み", status: "completed" };
  }
  const now = new Date();
  const target = new Date(deadlineStr);
  const diffMs = target - now;

  if (diffMs <= 0) {
    return { text: "期限切れ！", status: "urgent" };
  }

  const diffHours = diffMs / (1000 * 60 * 60);
  const days = Math.floor(diffHours / 24);
  const hours = Math.floor(diffHours % 24);
  const minutes = Math.floor((diffMs / (1000 * 60)) % 60);

  if (diffHours <= 24) {
    return { text: `あと ${hours}時間${minutes}分`, status: "urgent" };
  }
  if (days <= 3) {
    return { text: `あと ${days}日 ${hours}時間`, status: "warning" };
  }
  return { text: `あと ${days}日`, status: "normal" };
}

function renderTasks() {
  if (!tasksListEl) return;
  const showCompleted = showCompletedCheckbox ? showCompletedCheckbox.checked : false;

  let filtered = tasks.filter((t) => (showCompleted ? true : !t.completed));
  if (selectedDateStr) {
    filtered = filtered.filter((t) => t.deadline.startsWith(selectedDateStr));
    if (tasksListTitleEl) tasksListTitleEl.textContent = `${selectedDateStr} 締切の課題`;
  } else if (tasksListTitleEl) {
    tasksListTitleEl.textContent = showCompleted
      ? "すべての課題（期限順）"
      : "未完了の課題（期限順）";
  }

  filtered.sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    return new Date(a.deadline) - new Date(b.deadline);
  });

  tasksListEl.innerHTML = "";

  if (filtered.length === 0) {
    tasksListEl.innerHTML = `<div class="empty-message">表示する課題はありません</div>`;
    return;
  }

  filtered.forEach((task) => {
    const info = getCountdownInfo(task.deadline, task.completed);

    const item = document.createElement("div");
    item.className = `task-item ${info.status}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      saveTasks();
      renderAll();
    });

    const body = document.createElement("div");
    body.className = "task-body";

    const memoHtml = task.memo ? ` ｜ メモ：${escapeHtml(task.memo)}` : "";
    body.innerHTML = `
      <div class="task-top">
        <span class="subject-badge">${escapeHtml(task.subject)}</span>
        <span class="countdown-badge">${info.text}</span>
      </div>
      <div class="task-title">${escapeHtml(task.title)}</div>
      <div class="task-meta">期限：${formatDisplayDeadline(task.deadline)}${memoHtml}</div>
    `;

    const delBtn = document.createElement("button");
    delBtn.className = "delete-btn";
    delBtn.textContent = "削除";
    delBtn.addEventListener("click", () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      saveTasks();
      renderAll();
    });

    item.appendChild(checkbox);
    item.appendChild(body);
    item.appendChild(delBtn);
    tasksListEl.appendChild(item);
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderAll() {
  renderTasks();
}

if (resetFilterBtn) {
  resetFilterBtn.addEventListener("click", () => {
    selectedDateStr = null;
    renderAll();
  });
}

if (showCompletedCheckbox) {
  showCompletedCheckbox.addEventListener("change", renderTasks);
}

const openModalBtn = document.getElementById("open-modal-btn");
if (openModalBtn && taskModal) {
  openModalBtn.addEventListener("click", () => {
    const defaultDeadline = new Date();
    defaultDeadline.setDate(defaultDeadline.getDate() + 1);
    defaultDeadline.setHours(23, 59, 0, 0);
    const deadlineInput = document.getElementById("deadline-input");
    if (deadlineInput) deadlineInput.value = toLocalDatetimeValue(defaultDeadline);
    taskModal.classList.remove("hidden");
  });
}

function closeModal() {
  if (taskModal) taskModal.classList.add("hidden");
  if (taskForm) taskForm.reset();
}

const closeModalBtn = document.getElementById("close-modal-btn");
if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);

const cancelModalBtn = document.getElementById("cancel-modal-btn");
if (cancelModalBtn) cancelModalBtn.addEventListener("click", closeModal);

if (taskForm) {
  taskForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const newTask = {
      id: String(Date.now()),
      subject: document.getElementById("subject-input").value.trim(),
      title: document.getElementById("title-input").value.trim(),
      deadline: document.getElementById("deadline-input").value,
      memo: document.getElementById("memo-input").value.trim(),
      completed: false
    };
    tasks.push(newTask);
    saveTasks();
    closeModal();
    renderAll();
  });
}

// ====== 6. 推しクラブ 順位＆次戦トラッカー ======
function loadFootballCache() {
  const raw = localStorage.getItem(FOOTBALL_CACHE_KEY);
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch (e) {}
  }
  return {};
}

function saveFootballCache() {
  localStorage.setItem(FOOTBALL_CACHE_KEY, JSON.stringify(footballDataMap));
}

function formatMatchCountdown(isoDateStr) {
  if (!isoDateStr) return "日程未定";
  const now = new Date();
  const ko = new Date(isoDateStr);
  if (isNaN(ko.getTime())) return "日程未定";

  const diffMs = ko - now;
  if (diffMs <= 0 && diffMs > -2 * 60 * 60 * 1000) {
    return "LIVE";
  }
  if (diffMs <= 0) {
    return "終了済";
  }

  const diffHours = diffMs / (1000 * 60 * 60);
  const days = Math.floor(diffHours / 24);
  const hours = Math.floor(diffHours % 24);
  const mins = Math.floor((diffMs / (1000 * 60)) % 60);

  if (diffHours <= 24) {
    return `${hours}時間${mins}分`;
  }
  return `${days}日 ${hours}時間`;
}

function formatKickoffJST(isoDateStr) {
  if (!isoDateStr) return "日時未定";
  const d = new Date(isoDateStr);
  if (isNaN(d.getTime())) return "日時未定";
  const weekNames = ["日", "月", "火", "水", "木", "金", "土"];
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getMonth() + 1}/${d.getDate()}(${weekNames[d.getDay()]}) ${pad(d.getHours())}:${pad(d.getMinutes())} K.O.`;
}

function renderFootballGrid() {
  const gridEl = document.getElementById("football-grid");
  if (!gridEl) return;
  gridEl.innerHTML = "";

  FOLLOWED_CLUBS.forEach((club) => {
    const info = footballDataMap[club.code] || {};
    const rankText = info.rank ? `${info.rank}位` : "--位";
    const oppName = info.nextOpp || "TBD";
    const venueTag = info.venue ? `(${info.venue})` : "";
    const compTag = info.comp ? ` ${info.comp}` : "";
    const cdText = formatMatchCountdown(info.kickoff);
    const koText = formatKickoffJST(info.kickoff);

    const card = document.createElement("div");
    card.className = "club-card";
    card.innerHTML = `
      <div class="club-top-row">
        <div class="club-id-group">
          <span class="club-code">${escapeHtml(club.displayName)}</span>
          <span class="league-tag">${club.league}</span>
        </div>
        <div class="rank-pill">
          <span class="rank-num">${rankText}</span>
        </div>
      </div>
      <div class="club-next-box">
        <div class="next-match-top">
          <span class="next-opp">vs ${escapeHtml(oppName)} ${venueTag}${escapeHtml(compTag)}</span>
          <span class="match-cd-tag">${cdText}</span>
        </div>
        <div class="next-kickoff">${koText}</div>
      </div>
    `;
    gridEl.appendChild(card);
  });
}

async function fetchLeagueStandings(espnLeague) {
  const url = `https://site.api.espn.com/apis/v2/sports/soccer/${espnLeague}/standings`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Standings error: ${espnLeague}`);
  const data = await res.json();
  return data?.children?.[0]?.standings?.entries || [];
}

async function fetchLeagueScoreboardEvents(espnLeague) {
  const now = new Date();
  const future = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000);
  const pad = (n) => String(n).padStart(2, "0");
  const fmt = (d) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;

  const url = `https://site.api.espn.com/apis/site/v2/sports/soccer/${espnLeague}/scoreboard?dates=${fmt(now)}-${fmt(future)}`;
  const res = await fetch(url);
  if (!res.ok) return [];
  const data = await res.json();
  return data?.events || [];
}

function parseEventForClub(ev, club) {
  const comp = ev.competitions?.[0] || ev;
  const competitors = comp?.competitors || [];

  const isMyTeam = (c) => {
    const t = c.team || c;
    if (String(t.id) === String(club.espnId)) return true;
    const abbr = (t.abbreviation || "").toUpperCase();
    const name = (t.displayName || t.shortDisplayName || "").toLowerCase();
    return club.aliases.some((a) => a.toUpperCase() === abbr || name.includes(a.toLowerCase()));
  };

  const myTeam = competitors.find(isMyTeam);
  if (!myTeam) return null;

  const oppTeam = competitors.find((c) => c !== myTeam);
  const oppObj = oppTeam?.team || oppTeam;

  let oppName = toReadableTeamName(oppObj);
  if (oppName === "TBD" && ev.shortName) {
    const parts = ev.shortName.split(/\s+(?:vs|at|v|@)\s+/i);
    if (parts.length === 2) {
      const p0 = parts[0].trim();
      const p1 = parts[1].trim();
      oppName = p0.toUpperCase() === club.code ? p1 : p0;
    }
  }

  let venue = "";
  if (myTeam?.homeAway === "home") venue = "H";
  else if (myTeam?.homeAway === "away") venue = "A";
  else if (ev.shortName && (ev.shortName.includes(" at ") || ev.shortName.includes(" @ "))) {
    venue = ev.shortName.toUpperCase().startsWith(club.code) ? "A" : "H";
  }

  const compCode = detectCompetitionCode(ev, club.league);

  return {
    nextOpp: oppName,
    venue,
    comp: compCode,
    kickoff: ev.date
  };
}

async function fetchTeamNextMatch(club, leagueBoardEvents) {
  const now = new Date();
  const candidateUrls = [
    `https://site.api.espn.com/apis/site/v2/sports/soccer/all/teams/${club.espnId}/schedule?fixture=true`,
    `https://site.api.espn.com/apis/site/v2/sports/soccer/${club.espnLeague}/teams/${club.espnId}/schedule?fixture=true`
  ];

  let allEvents = [...(leagueBoardEvents || [])];
  for (const url of candidateUrls) {
    try {
      const res = await fetch(url);
      if (!res.ok) continue;
      const data = await res.json();
      const events = data?.events || [];
      if (events.length > 0) {
        allEvents = allEvents.concat(events);
      }
    } catch (e) {}
  }

  const upcoming = allEvents
    .filter((ev) => {
      if (!ev || !ev.date) return false;
      const comp = ev.competitions?.[0] || ev;
      const state = comp?.status?.type?.state;
      const completed = comp?.status?.type?.completed;
      if (completed === true || state === "post") return false;
      const ko = new Date(ev.date);
      if (ko.getTime() <= now.getTime() - 2 * 60 * 60 * 1000) return false;
      return parseEventForClub(ev, club) !== null;
    })
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  if (upcoming.length === 0) return null;
  return parseEventForClub(upcoming[0], club);
}

async function fetchAllFootballData() {
  const statusEl = document.getElementById("football-status");
  renderFootballGrid();
  if (statusEl) statusEl.textContent = "最新データ取得中...";

  const uniqueLeagues = [...new Set(FOLLOWED_CLUBS.map((c) => c.espnLeague))];
  const standingsByLeague = {};
  const scoreboardByLeague = {};

  try {
    await Promise.all(
      uniqueLeagues.map(async (lg) => {
        const [stRes, sbRes] = await Promise.allSettled([
          fetchLeagueStandings(lg),
          fetchLeagueScoreboardEvents(lg)
        ]);
        if (stRes.status === "fulfilled") standingsByLeague[lg] = stRes.value;
        if (sbRes.status === "fulfilled") scoreboardByLeague[lg] = sbRes.value;
      })
    );

    await Promise.all(
      FOLLOWED_CLUBS.map(async (club) => {
        const current = footballDataMap[club.code] || {};

        const entries = standingsByLeague[club.espnLeague] || [];
        const matched = entries.find((entry) => {
          const t = entry.team || {};
          if (String(t.id) === club.espnId) return true;
          const abbr = (t.abbreviation || "").toUpperCase();
          const name = (t.displayName || "").toLowerCase();
          return club.aliases.some(
            (a) => a.toUpperCase() === abbr || name.includes(a.toLowerCase())
          );
        });

        if (matched) {
          const stats = matched.stats || [];
          const rankStat = stats.find((s) => s.name === "rank");
          if (rankStat) current.rank = Number(rankStat.value);
        }

        try {
          const nextMatch = await fetchTeamNextMatch(club, scoreboardByLeague[club.espnLeague]);
          if (nextMatch) {
            current.nextOpp = nextMatch.nextOpp;
            current.venue = nextMatch.venue;
            current.comp = nextMatch.comp;
            current.kickoff = nextMatch.kickoff;
          }
        } catch (e) {
          console.warn(e);
        }

        footballDataMap[club.code] = current;
      })
    );

    saveFootballCache();
    renderFootballGrid();

    const now = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    if (statusEl) statusEl.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}更新`;
  } catch (e) {
    renderFootballGrid();
    if (statusEl) statusEl.textContent = "キャッシュ表示中";
  }
}

const refreshFootballBtn = document.getElementById("refresh-football-btn");
if (refreshFootballBtn) {
  refreshFootballBtn.addEventListener("click", fetchAllFootballData);
}

// 手動設定モーダル制御
const fbClubSelect = document.getElementById("fb-club-select");
function fillFootballModalFields(code) {
  const info = footballDataMap[code] || {};
  const rankInput = document.getElementById("fb-rank-input");
  const oppInput = document.getElementById("fb-opp-input");
  const venueSelect = document.getElementById("fb-venue-select");
  const kickoffInput = document.getElementById("fb-kickoff-input");

  if (rankInput) rankInput.value = info.rank || "";
  if (oppInput) oppInput.value = info.nextOpp || "";
  if (venueSelect) venueSelect.value = info.venue || "H";
  if (kickoffInput) {
    if (info.kickoff) {
      const d = new Date(info.kickoff);
      if (!isNaN(d.getTime())) {
        kickoffInput.value = toLocalDatetimeValue(d);
        return;
      }
    }
    kickoffInput.value = "";
  }
}

const editFootballBtn = document.getElementById("edit-football-btn");
if (editFootballBtn && fbClubSelect && footballModal) {
  editFootballBtn.addEventListener("click", () => {
    fillFootballModalFields(fbClubSelect.value);
    footballModal.classList.remove("hidden");
  });
}

if (fbClubSelect) {
  fbClubSelect.addEventListener("change", () => {
    fillFootballModalFields(fbClubSelect.value);
  });
}

function closeFootballModal() {
  if (footballModal) footballModal.classList.add("hidden");
}

const closeFootballModalBtn = document.getElementById("close-football-modal-btn");
if (closeFootballModalBtn) closeFootballModalBtn.addEventListener("click", closeFootballModal);

const cancelFootballModalBtn = document.getElementById("cancel-football-modal-btn");
if (cancelFootballModalBtn) cancelFootballModalBtn.addEventListener("click", closeFootballModal);

if (footballForm && fbClubSelect) {
  footballForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const code = fbClubSelect.value;
    const club = FOLLOWED_CLUBS.find((c) => c.code === code);
    const current = footballDataMap[code] || {};
    const rankVal = Number(document.getElementById("fb-rank-input").value);
    const oppVal = document.getElementById("fb-opp-input").value.trim();
    const venueVal = document.getElementById("fb-venue-select").value;
    const koVal = document.getElementById("fb-kickoff-input").value;

    if (rankVal > 0) current.rank = rankVal;
    if (oppVal) current.nextOpp = oppVal;
    current.venue = venueVal;
    if (!current.comp && club) current.comp = club.league;
    if (koVal) current.kickoff = new Date(koVal).toISOString();

    footballDataMap[code] = current;
    saveFootballCache();
    renderFootballGrid();
    closeFootballModal();
    const statusEl = document.getElementById("football-status");
    if (statusEl) statusEl.textContent = "手動反映済";
  });
}

// 定期実行
updateHeaderClockAndTrains();
setInterval(updateHeaderClockAndTrains, 1000);

fetchSoftBankStock();
setInterval(fetchSoftBankStock, 30 * 1000);

fetchTokyoWeather();
setInterval(fetchTokyoWeather, 30 * 60 * 1000);

fetchAllFootballData();
setInterval(fetchAllFootballData, 60 * 60 * 1000);

renderAll();
setInterval(() => {
  renderTasks();
  renderFootballGrid();
}, 60000);
