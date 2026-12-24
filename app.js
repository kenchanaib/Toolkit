// ==================== 雙語文案設定 ====================
const I18N = {
  zh: {
    pageTitle: "香港金融管理局｜互動劇目主頁",
    navHome: "主頁",
    navDramas: "劇目",
    navGames: "遊戲",
    btnPlay: "播放",
    btnInfo: "詳細資料",
    btnBackHome: "← 返回主頁",
    sectionDramas: "熱門推薦",
    sectionGames: "遊戲",
    sectionEpisodes: "分集",
    rotateHint: "請將手機橫向放置以達至最佳效果",
    iosSwipeText: "向上滑動隱藏網址列",
    btnDismiss: "略過",
    comingSoon: "此項目即將推出，請先設定對應的影片流程",
  },
  en: {
    pageTitle: "HKMA | Interactive Drama Portal",
    navHome: "Home",
    navDramas: "Dramas",
    navGames: "Games",
    btnPlay: "Play",
    btnInfo: "More Info",
    btnBackHome: "← Home",
    sectionDramas: "Top Picks",
    sectionGames: "Games",
    sectionEpisodes: "Episodes",
    rotateHint: "Rotate your phone to landscape for the best experience",
    iosSwipeText: "Swipe up to hide the address bar",
    btnDismiss: "Dismiss",
    comingSoon: "Coming soon — configure this drama's video nodes in app.js",
  },
};

// ==================== 3 部互動影片遊戲設定（同頁播放，不跳轉不彈網址列） ====================
// 按鈕熱區座標 (left, top, width, height) 均為相對於 1920x1080 畫面的百分比 (%)
// 網址加上 ?debug=1 可顯示所有透明按鈕的紫色虛線框方便微調座標
const DRAMAS = [
  {
    id: "love-letter",
    rank: 1,
    heroImage: "assets/hero-1.jpg",
    posterImage: "assets/post-1.jpg",
    zh: {
      title: "寄不出的情書",
      rankText: "本週熱門推薦第一名",
      tag: "互動防騙短劇・第 1 部",
      desc: "年輕的阿智因為收到偽冒銀行的短訊並交出了密碼，積蓄被全數掏空。他渾身濕透、神情茫然地走進那間熟悉的分行……",
    },
    en: {
      title: "The Unsent Love Letter",
      rankText: "#1 Trending This Week",
      tag: "Interactive Drama • Ep. 1",
      desc: "After falling for a phishing SMS and giving away his password, young Ah Chi loses all his savings. Drenched in rain, he walks into his familiar bank branch...",
    },
    episodes: [
      {
        id: "love-letter-1",
        thumb: "videos/love-letter-1/1-open - frame.jpg",
        zh: {
          title: "上集",
          desc: "阿智成為富豪後回到小鎮。某夜，他突然收到一條來自「銀行」的緊急短訊，聲稱帳戶有風險，要求他提供登入密碼以進行驗證……",
        },
        en: {
          title: "Choice 1: Spotting Phishing SMS",
          desc: "Returning to his hometown after making his fortune, Ah Chi receives an urgent SMS from a 'bank' warning of account risks and asking for his login password...",
        },
        // 上集：videos/love-letter-1/ 內的所有影片流程
        // showLastSeconds: 控制按鈕在影片最後幾秒才出現（例如 2 = 最後 2 秒出現、5 = 最後 5 秒出現、0 或不寫 = 一開始就出現）
        nodes: [
          {
            // index 0: 開場
            src: "videos/love-letter-1/1-open.mp4",
            poster: "videos/love-letter-1/1-open - frame.jpg",
            hotspots: [
              { label: "Next -> 1-op.mp4", left: 74.7, top: 70.4, width: 16.0, height: 11.3, nextNode: 1, showLastSeconds: 3 },
            ],
          },
          {
            // index 1: 選項頁
            src: "videos/love-letter-1/1-op.mp4",
            poster: "videos/love-letter-1/1-op - frame.jpg",
            hotspots: [
              { label: "Option 1 -> 1-good.mp4", left: 64.9, top: 70.2, width: 19.5, height: 16.2, nextNode: 2, showLastSeconds: 3 },
              { label: "Option 2 -> 1-fail.mp4", left: 14.3, top: 70.2, width: 19.5, height: 16.2, nextNode: 3, showLastSeconds: 3 },
            ],
          },
          {
            // index 2: 正確選項 -> 進入結局
            src: "videos/love-letter-1/1-good.mp4",
            poster: "videos/love-letter-1/1-next - frame.jpg",
            hotspots: [
              { label: "Next -> 1-end.mp4", left: 74.6, top: 70.8, width: 16.2, height: 9.2, nextNode: 5, showLastSeconds: 3 },
            ],
          },
          {
            // index 3: 錯誤選項 -> 重試提示
            src: "videos/love-letter-1/1-fail.mp4",
            poster: "videos/love-letter-1/1-next - frame.jpg",
            hotspots: [
              { label: "Retry -> 1-restart.mp4", left: 73.6, top: 70.8, width: 16.2, height: 9.2, nextNode: 4, showLastSeconds: 3 },
            ],
          },
          {
            // index 4: 重新選擇 -> 回到 1-op.mp4
            src: "videos/love-letter-1/1-restart.mp4",
            poster: "videos/love-letter-1/1-op - frame.jpg",
            hotspots: [
              { label: "Option 1 -> 1-good.mp4", left: 64.9, top: 70.2, width: 19.5, height: 16.2, nextNode: 2, showLastSeconds: 3 },
              { label: "Option 2 -> 1-fail.mp4", left: 14.3, top: 70.2, width: 19.5, height: 16.2, nextNode: 3, showLastSeconds: 3 },
            ],
          },
          {
            // index 5: 上集結局（最後 2 秒或播完顯示重播熱區）
            src: "videos/love-letter-1/1-end.mp4",
            poster: "videos/love-letter-1/1-end - frame.jpg",
            hotspots: [
              { label: "Replay -> 1-open.mp4", left: 75.0, top: 80.8, width: 25.0, height: 19.2, nextNode: 0, showLastSeconds: 3 },
            ],
          },
        ],
      },
      {
        id: "love-letter-2",
        thumb: "videos/love-letter-2/1-open - frame.jpg",
        zh: {
          title: "下集",
          desc: "數年之後努力創業衣錦還鄉的阿智突然接到久未聯絡的小安邀約聚舊，觸動了阿智塵封已久的回憶……",
        },
        en: {
          title: "Mid-Story Transition",
          desc: "Years later, after building his own business and returning home in triumph, Ah Chi receives an unexpected reunion invitation from Xiao An, stirring up long-buried memories...",
        },
        // 下集：之後將 videos/love-letter-2/ 內的影片照上方格式填入即可
        nodes: [
          {
            // index 0: 開場
            src: "videos/love-letter-2/1-open.mp4",
            poster: "videos/love-letter-2/1-open - frame.jpg",
            hotspots: [
              { label: "Option 1 -> 1-good.mp4", left: 64.9, top: 70.2, width: 19.5, height: 16.2, nextNode: 3, showLastSeconds: 3 },
              { label: "Option 2 -> 1-fail.mp4", left: 14.3, top: 70.2, width: 19.5, height: 16.2, nextNode: 1, showLastSeconds: 3 },
            ],
          },
          {
            // index 1: 選項頁
            src: "videos/love-letter-2/1-fail.mp4",
            poster: "videos/love-letter-2/1-op - frame.jpg",
            hotspots: [
              { label: "Option 1 -> 1-restart.mp4", left: 73.9, top: 69.2, width: 14.5, height: 11.2, nextNode: 2, showLastSeconds: 3 },
            ],
          },
          {
            // index 2: 正確選項 -> 進入結局
            src: "videos/love-letter-2/1-restart.mp4",
            poster: "videos/love-letter-2/1-restart - frame.jpg",
            hotspots: [
              { label: "Option 1 -> 1-good.mp4", left: 64.9, top: 70.2, width: 19.5, height: 16.2, nextNode: 3, showLastSeconds: 3 },
              { label: "Option 2 -> 1-fail.mp4", left: 14.3, top: 70.2, width: 19.5, height: 16.2, nextNode: 1, showLastSeconds: 3 },
            ],
          },
          {
            // index 3: 錯誤選項 -> 重試提示
            src: "videos/love-letter-2/1-good.mp4",
            poster: "videos/love-letter-2/1-op - frame.jpg",
            hotspots: [
              { label: "Good -> 1-next.mp4", left: 73.6, top: 70.8, width: 16.2, height: 9.2, nextNode: 4, showLastSeconds: 3 },
            ],
          },
          {
            // index 4: 重新選擇 -> 回到 1-op.mp4
            src: "videos/love-letter-2/1-next.mp4",
            poster: "videos/love-letter-2/1-next - frame.jpg",
            hotspots: [
              { label: "Next -> 1-end.mp4", left: 74.9, top: 69.2, width: 14.5, height: 11.2, nextNode: 5, showLastSeconds: 3 },
            ],
          },
          {
            // index 5: 上集結局（最後 2 秒或播完顯示重播熱區）
            src: "videos/love-letter-2/1-end.mp4",
            poster: "videos/love-letter-2/1-end - frame.jpg",
            hotspots: [
              { label: "Replay -> 1-open.mp4", left: 75.0, top: 80.8, width: 25.0, height: 19.2, nextNode: 0, showLastSeconds: 3 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "an-cun-bank",
    rank: 2,
    heroImage: "assets/hero-1.jpg",
    posterImage: "assets/post-1.jpg",
    zh: {
      title: "安存錢莊",
      rankText: "本週熱門推薦第二名",
      tag: "互動古裝短劇・第 2 部",
      desc: "穿越回古代錢莊，面對真假難辨的票據與高息誘惑，掌櫃與儲戶該如何辨識騙局、守護血汗錢？",
    },
    en: {
      title: "An Cun Money House",
      rankText: "#2 Trending This Week",
      tag: "Interactive Drama • Ep. 2",
      desc: "Step into a traditional money house where forged bills and too-good-to-be-true returns test your financial vigilance.",
    },
    nodes: [], // 準備好影片後照上方格式填入 nodes 即可
  },
  {
    id: "ai-deposit",
    rank: 3,
    heroImage: "assets/hero-1.jpg",
    posterImage: "assets/post-1.jpg",
    zh: {
      title: "滅世AI與百年定存",
      rankText: "本週熱門推薦第三名",
      tag: "互動科幻短劇・第 3 部",
      desc: "在 AI 掌控金融網絡的未來世界，一張塵封百年的定期存款單背後，隱藏著一場足以改寫命運的抉擇。",
    },
    en: {
      title: "Doomsday AI & Century Deposit",
      rankText: "#3 Trending This Week",
      tag: "Interactive Drama • Ep. 3",
      desc: "In a future ruled by rogue AI networks, a century-old time deposit holds the key to survival and smart financial choices.",
    },
    nodes: [],
  },
];

// ==================== 6 個小遊戲卡片設定 ====================
const MINI_GAMES = [
  { id: "mini-1", image: "assets/g1.jpg", url: "", zh: "精明理財小挑戰 1", en: "Smart Finance 1" },
  { id: "mini-2", image: "assets/game-2.svg", url: "", zh: "防騙大作戰 2", en: "Anti-Scam Quest 2" },
  { id: "mini-3", image: "assets/game-3.svg", url: "", zh: "反詐危機 3", en: "Scam Alert 3" },
  { id: "mini-4", image: "assets/game-4.svg", url: "", zh: "密碼保衛戰 4", en: "Password Guard 4" },
  { id: "mini-5", image: "assets/game-5.svg", url: "", zh: "銀行保安員 5", en: "Bank Security 5" },
  { id: "mini-6", image: "assets/game-6.svg", url: "", zh: "精明消費達人 6", en: "Smart Spender 6" },
];

// ==================== 裝置偵測與狀態 ====================
const urlParams = new URLSearchParams(window.location.search);
const isDebug = urlParams.get("debug") === "1";
if (isDebug) {
  document.body.classList.add("debug-hotspots");
}

const ua = navigator.userAgent || "";
const isIPad = /iPad/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const isIPhone = /iPhone|iPod/i.test(ua);
const isIOS = isIPhone || isIPad;
const isAndroid = /Android/i.test(ua);
const isMobile = isIOS || isAndroid;
const isStandalone = window.navigator.standalone === true || window.matchMedia("(display-mode: standalone)").matches;
// iPad 不進入全螢幕，只有 iPhone 與 Android 手機啟用全螢幕／隱藏網址列邏輯
const canFullscreen = !isIPad && !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
const isIOSBrowser = isIPhone && !canFullscreen && !isStandalone;

if (isIOSBrowser) {
  document.body.classList.add("ios-browser");
}

let currentLang = "zh";
let activeDramaIndex = 0;
let modalDramaIndex = 0;
let toastTimer = null;

// SPA 播放器狀態
let isPlayerOpen = false;
let currentDramaIndex = 0;
let currentFlow = null;
let currentNodeIndex = 0;
let switchToken = 0;
let savedHomeScrollY = 0;
let iosSwipeDismissed = false;
let iosCheckTimer = null;

// DOM 參考
const homeMain = document.getElementById("home-main");
const siteHeader = document.getElementById("site-header");
const heroBg = document.getElementById("hero-bg");
const heroTitle = document.getElementById("hero-title");
const heroRankNum = document.getElementById("hero-rank-num");
const heroRankText = document.getElementById("hero-rank-text");
const heroDesc = document.getElementById("hero-desc");
const heroPlayBtn = document.getElementById("hero-play-btn");
const heroInfoBtn = document.getElementById("hero-info-btn");

const dramaGrid = document.getElementById("drama-grid");
const gamesGrid = document.getElementById("games-grid");

const detailView = document.getElementById("detail-view");
const detailCloseBtn = document.getElementById("detail-close-btn");
const detailHeroBg = document.getElementById("detail-hero-bg");
const detailTitle = document.getElementById("detail-title");
const detailRankNum = document.getElementById("detail-rank-num");
const detailRankText = document.getElementById("detail-rank-text");
const detailDesc = document.getElementById("detail-desc");
const detailPlayBtn = document.getElementById("detail-play-btn");
const detailEpisodesList = document.getElementById("detail-episodes-list");
const toastMsg = document.getElementById("toast-msg");

const playerView = document.getElementById("player-view");
const videoStage = document.getElementById("video-stage");
const videoA = document.getElementById("video-a");
const videoB = document.getElementById("video-b");
const hotspotsLayer = document.getElementById("hotspots-layer");
const resumeOverlay = document.getElementById("player-resume-overlay");
const bufferingIndicator = document.getElementById("buffering-indicator");
const backHomeBtn = document.getElementById("back-home-btn");
const rotateHint = document.getElementById("rotate-hint");
const iosSwipeOverlay = document.getElementById("ios-swipe-overlay");
const iosSwipeDismiss = document.getElementById("ios-swipe-dismiss");

let activeVideo = videoA;
let standbyVideo = videoB;

const navBtns = Array.from(document.querySelectorAll(".nav-btn"));
const langBtns = Array.from(document.querySelectorAll(".lang-btn"));

// ==================== 全螢幕控制（針對整個 documentElement，主頁↔播放器切換不退出全螢幕） ====================
function getViewportSize() {
  const vw = window.visualViewport ? window.visualViewport.width : window.innerWidth;
  const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
  return { vw, vh };
}

function isLandscapeMode() {
  const size = getViewportSize();
  return size.vw > size.vh;
}

function isFullscreen() {
  return !!(document.fullscreenElement || document.webkitFullscreenElement);
}

function lockLandscapeIfSupported() {
  if (isAndroid && screen.orientation && typeof screen.orientation.lock === "function") {
    try {
      const lp = screen.orientation.lock("landscape");
      if (lp && typeof lp.catch === "function") lp.catch(() => {});
    } catch (e) {}
  }
}

function unlockOrientationIfSupported() {
  try {
    if (screen.orientation && typeof screen.orientation.unlock === "function") {
      screen.orientation.unlock();
    }
  } catch (e) {}
}

function enterFullscreen(shouldLockLandscape) {
  if (!canFullscreen) return;
  if (isFullscreen()) {
    if (shouldLockLandscape) lockLandscapeIfSupported();
    return;
  }
  const root = document.documentElement;
  const req = root.requestFullscreen || root.webkitRequestFullscreen;
  if (req) {
    try {
      const p = req.call(root, { navigationUI: "hide" });
      if (p && typeof p.then === "function") {
        p.then(() => {
          if (shouldLockLandscape) lockLandscapeIfSupported();
        }).catch(() => {});
      } else if (shouldLockLandscape) {
        lockLandscapeIfSupported();
      }
    } catch (e) {}
  }
}

function isIOSUrlBarExpanded() {
  const size = getViewportSize();
  const screenShortSide = Math.min(window.screen.width, window.screen.height);
  return size.vh < screenShortSide - 65;
}

function checkAndShowIOSSwipeOverlay() {
  if (!isPlayerOpen || !isIOSBrowser || iosSwipeDismissed || !isLandscapeMode()) {
    iosSwipeOverlay.style.display = "none";
    return;
  }
  if (isIOSUrlBarExpanded()) {
    if (window.scrollY > 20) window.scrollTo(0, 0);
    iosSwipeOverlay.style.display = "flex";
  } else {
    iosSwipeOverlay.style.display = "none";
  }
}

function scheduleIOSFullscreenCheck() {
  if (!isPlayerOpen || !isIOSBrowser) return;
  if (iosCheckTimer) {
    clearTimeout(iosCheckTimer);
    iosCheckTimer = null;
  }
  if (!isLandscapeMode()) {
    iosSwipeOverlay.style.display = "none";
    return;
  }
  iosSwipeOverlay.style.display = "none";
  window.scrollTo(0, 1);
  iosCheckTimer = setTimeout(() => {
    iosCheckTimer = null;
    checkAndShowIOSSwipeOverlay();
  }, 450);
}

// ==================== Home Page 渲染 ====================
function renderHero() {
  const drama = DRAMAS[activeDramaIndex];
  const copy = drama[currentLang];
  heroBg.src = drama.heroImage;
  heroBg.alt = copy.title;
  heroTitle.textContent = copy.title;
  heroRankNum.textContent = String(drama.rank);
  heroRankText.textContent = copy.rankText;
  heroDesc.textContent = copy.desc;
}

function renderDramas() {
  dramaGrid.innerHTML = "";
  DRAMAS.forEach((drama, index) => {
    const copy = drama[currentLang];
    const card = document.createElement("div");
    card.className = "drama-card" + (index === activeDramaIndex ? " is-selected" : "");
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");

    card.innerHTML = `
      <div class="drama-poster-wrap">
        <span class="drama-rank-number">${drama.rank}</span>
        <img class="drama-poster" src="${drama.posterImage}" alt="${copy.title}">
      </div>
      <div class="drama-caption">${copy.title}</div>
    `;

    card.addEventListener("click", () => {
      activeDramaIndex = index;
      renderHero();
      renderDramas();
      openDetailModal(index);
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        card.click();
      }
    });

    dramaGrid.appendChild(card);
  });
}

function renderGames() {
  gamesGrid.innerHTML = "";
  MINI_GAMES.forEach((game) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "game-card";
    btn.title = game[currentLang];
    btn.innerHTML = `<img src="${game.image}" alt="${game[currentLang]}">`;
    btn.addEventListener("click", () => {
      if (game.url) {
        window.location.href = game.url;
      } else {
        showToast(I18N[currentLang].comingSoon);
      }
    });
    gamesGrid.appendChild(btn);
  });
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "zh" ? "zh-HK" : "en";
  document.title = I18N[lang].pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (I18N[lang][key]) {
      el.textContent = I18N[lang][key];
    }
  });

  langBtns.forEach((btn) => {
    btn.classList.toggle("is-active", btn.getAttribute("data-lang") === lang);
  });

  renderHero();
  renderDramas();
  renderGames();

  if (detailView.classList.contains("is-open")) {
    renderDetailView(modalDramaIndex);
  }
}

// ==================== Home Page 導覽捲動 ====================
function scrollToSection(sectionId) {
  if (sectionId === "section-hero") {
    // 在 iOS 上捲到 1px 而非 0px，避免 Safari 把已收合的網址列重新彈出來
    window.scrollTo({ top: isIOSBrowser ? 1 : 0, behavior: "smooth" });
    return;
  }

  const target = document.getElementById(sectionId);
  if (!target) return;

  const headerH = siteHeader ? siteHeader.offsetHeight : 0;
  const top = target.getBoundingClientRect().top + window.scrollY - headerH - 12;
  window.scrollTo({ top: Math.max(isIOSBrowser ? 1 : 0, top), behavior: "smooth" });
}

let navScrollLockUntil = 0;

function updateActiveNavOnScroll() {
  if (isPlayerOpen || detailView.classList.contains("is-open") || performance.now() < navScrollLockUntil) return;
  const headerH = siteHeader ? siteHeader.offsetHeight : 0;
  const dramasEl = document.getElementById("section-dramas");
  const gamesEl = document.getElementById("section-games");

  const dramasTop = dramasEl.getBoundingClientRect().top - headerH;
  const gamesTop = gamesEl.getBoundingClientRect().top - headerH;

  let activeId = "section-hero";
  if (gamesTop <= window.innerHeight * 0.45) {
    activeId = "section-games";
  } else if (dramasTop <= window.innerHeight * 0.45 && window.scrollY > 20) {
    activeId = "section-dramas";
  }

  navBtns.forEach((btn) => {
    btn.classList.toggle("is-active", btn.getAttribute("data-scroll-target") === activeId);
  });
}

navBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.getAttribute("data-scroll-target");
    if (detailView.classList.contains("is-open")) {
      closeDetailModal(false);
    }
    // 捲動動畫期間暫時鎖住 ScrollSpy，避免底線在「主頁 ↔ 劇目」間來回閃跳
    navScrollLockUntil = performance.now() + 750;
    navBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
    scrollToSection(targetId);
  });
});

langBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    applyLanguage(btn.getAttribute("data-lang"));
  });
});

// ==================== SPA 互動影片播放器邏輯 ====================
function getUniqueNextNodes(node) {
  const set = new Set();
  (node.hotspots || []).forEach((h) => {
    if (typeof h.nextNode === "number" && h.nextNode !== currentNodeIndex) {
      set.add(h.nextNode);
    }
  });
  return Array.from(set);
}

function preloadStandby(node) {
  if (!currentFlow) return;
  const nextIndices = getUniqueNextNodes(node);
  if (nextIndices.length >= 1) {
    const nextNode = currentFlow.nodes[nextIndices[0]];
    if (nextNode && standbyVideo.dataset.nodeIndex !== String(nextIndices[0])) {
      standbyVideo.pause();
      standbyVideo.poster = nextNode.poster || "";
      standbyVideo.src = nextNode.src;
      standbyVideo.dataset.nodeIndex = String(nextIndices[0]);
      standbyVideo.load();
    }
  }
}

function shouldShowHotspot(h, remainingSeconds, isEnded) {
  if (h.showOnEnded) {
    return isEnded;
  }
  if (typeof h.showLastSeconds === "number" && h.showLastSeconds > 0) {
    return isEnded || remainingSeconds <= h.showLastSeconds;
  }
  return true;
}

function updateHotspotVisibility(videoEl, isEnded) {
  const hasDuration = videoEl && isFinite(videoEl.duration) && videoEl.duration > 0;
  const remaining = hasDuration ? (videoEl.duration - videoEl.currentTime) : Infinity;

  const buttons = hotspotsLayer.querySelectorAll(".hotspot-btn");
  buttons.forEach((btn) => {
    const h = btn._hotspotConfig;
    if (!h) return;
    const visible = shouldShowHotspot(h, remaining, isEnded);
    btn.style.display = visible ? "" : "none";
  });
}

function renderHotspots(node, isEnded) {
  hotspotsLayer.innerHTML = "";
  (node.hotspots || []).forEach((h) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "hotspot-btn";
    btn._hotspotConfig = h;
    btn.style.left = h.left + "%";
    btn.style.top = h.top + "%";
    btn.style.width = h.width + "%";
    btn.style.height = h.height + "%";
    btn.setAttribute("aria-label", h.label || "Option");
    if (isDebug) {
      btn.textContent = h.label || "";
    }

    // 初始先隱藏需要延遲顯示的按鈕（等影片播到最後 N 秒再顯示並開放點擊）
    const initiallyVisible = shouldShowHotspot(h, Infinity, isEnded);
    btn.style.display = initiallyVisible ? "" : "none";

    btn.addEventListener("click", () => {
      if (typeof h.nextEpisode === "number") {
        const drama = DRAMAS[currentDramaIndex];
        const nextEp = drama && drama.episodes ? drama.episodes[h.nextEpisode] : null;
        if (nextEp && nextEp.nodes && nextEp.nodes.length > 0) {
          currentFlow = nextEp;
          playNode(0, false);
        } else {
          showToast(I18N[currentLang].comingSoon);
        }
        return;
      }
      playNode(h.nextNode, false);
    });

    hotspotsLayer.appendChild(btn);
  });
}

function waitForFirstFrame(videoEl, token, onReady) {
  let done = false;
  function finish() {
    if (done || token !== switchToken) return;
    done = true;
    // 多等 1 個 rAF 確保新影片第一幀已真正合成上螢幕，再把舊影片換到下層
    requestAnimationFrame(() => {
      if (token !== switchToken) return;
      onReady();
    });
  }

  function onPlaying() {
    if (done || token !== switchToken) return;
    if (typeof videoEl.requestVideoFrameCallback === "function") {
      videoEl.requestVideoFrameCallback(() => finish());
    } else if (videoEl.readyState >= 2) {
      finish();
    } else {
      videoEl.addEventListener("loadeddata", finish, { once: true });
    }
  }

  if (!videoEl.paused && videoEl.readyState >= 2 && videoEl.currentTime > 0) {
    onPlaying();
    return;
  }

  videoEl.addEventListener("playing", onPlaying, { once: true });
  if (typeof videoEl.requestVideoFrameCallback === "function") {
    videoEl.requestVideoFrameCallback(() => {
      if (videoEl.readyState >= 2) finish();
    });
  }
}

function playNode(nodeIndex, isInitialPlay) {
  if (!currentFlow || !currentFlow.nodes[nodeIndex]) return;
  const node = currentFlow.nodes[nodeIndex];
  const myToken = ++switchToken;
  currentNodeIndex = nodeIndex;

  resumeOverlay.classList.add("is-hidden");

  if (isInitialPlay) {
    // 第一次進入播放器：直接在 activeVideo 同步開播（就在點擊「播放」的手勢內，100% 放行有聲！）
    standbyVideo.pause();
    standbyVideo.removeAttribute("src");
    standbyVideo.dataset.nodeIndex = "";
    standbyVideo.classList.remove("is-front");

    activeVideo.pause();
    activeVideo.poster = node.poster || "";
    activeVideo.src = node.src;
    activeVideo.dataset.nodeIndex = String(nodeIndex);
    activeVideo.currentTime = 0;
    activeVideo.muted = false;
    activeVideo.playbackRate = 1.0;
    activeVideo.classList.add("is-front");

    renderHotspots(node, false);

    const p = activeVideo.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {
        resumeOverlay.classList.remove("is-hidden");
      });
    }

    preloadStandby(node);
    return;
  }

  const useStandby = standbyVideo.dataset.nodeIndex === String(nodeIndex) && !!standbyVideo.src;
  const nextVideo = standbyVideo;
  const prevVideo = activeVideo;

  if (!useStandby) {
    nextVideo.pause();
    nextVideo.poster = node.poster || "";
    nextVideo.src = node.src;
    nextVideo.dataset.nodeIndex = String(nodeIndex);
  } else if (nextVideo.readyState >= 1 && nextVideo.currentTime > 0.05) {
    nextVideo.currentTime = 0;
  }

  nextVideo.muted = false;
  nextVideo.playbackRate = 1.0;

  renderHotspots(node, false);

  const p = nextVideo.play();
  if (p && typeof p.catch === "function") {
    p.catch(() => {
      resumeOverlay.classList.remove("is-hidden");
    });
  }

  waitForFirstFrame(nextVideo, myToken, () => {
    nextVideo.classList.add("is-front");
    prevVideo.classList.remove("is-front");
    prevVideo.pause();

    activeVideo = nextVideo;
    standbyVideo = prevVideo;

    preloadStandby(node);
  });
}

function attachVideoEvents(videoEl) {
  videoEl.addEventListener("timeupdate", () => {
    if (!isPlayerOpen || videoEl !== activeVideo) return;
    updateHotspotVisibility(videoEl, false);
  });

  videoEl.addEventListener("loadedmetadata", () => {
    if (!isPlayerOpen || videoEl !== activeVideo) return;
    updateHotspotVisibility(videoEl, false);
  });

  videoEl.addEventListener("ended", () => {
    if (!isPlayerOpen || videoEl !== activeVideo || !currentFlow) return;
    updateHotspotVisibility(videoEl, true);
  });

  videoEl.addEventListener("waiting", () => {
    if (isPlayerOpen && videoEl === activeVideo) {
      bufferingIndicator.classList.add("is-visible");
    }
  });

  videoEl.addEventListener("playing", () => {
    if (videoEl === activeVideo) {
      bufferingIndicator.classList.remove("is-visible");
    }
  });
}

attachVideoEvents(videoA);
attachVideoEvents(videoB);

function openDramaPlayer(dramaIndex, episodeIndex = 0, pushHistory = true) {
  const drama = DRAMAS[dramaIndex];
  const episode = drama && drama.episodes && drama.episodes.length > 0
    ? drama.episodes[episodeIndex]
    : drama;

  if (!episode || !episode.nodes || episode.nodes.length === 0) {
    showToast(I18N[currentLang].comingSoon);
    return;
  }

  // 記住目前捲動位置
  savedHomeScrollY = window.scrollY;
  currentDramaIndex = dramaIndex;
  currentFlow = episode;
  isPlayerOpen = true;
  iosSwipeDismissed = false;

  document.body.classList.add("player-open");
  playerView.classList.add("is-open");
  playerView.setAttribute("aria-hidden", "false");

  // Android：在點擊「播放」當下進入全螢幕（整頁全螢幕，返回主頁時也不會退出）並鎖橫向
  if (canFullscreen && isMobile) {
    enterFullscreen(true);
  } else if (isIOSBrowser && isLandscapeMode()) {
    scheduleIOSFullscreenCheck();
  }

  resizePlayerStage();
  playNode(0, true);

  if (pushHistory) {
    try {
      const hashId = episode.id || drama.id;
      window.history.pushState({ view: "player", dramaIndex, episodeIndex }, "", "#drama=" + hashId);
    } catch (e) {}
  }
}

function closeDramaPlayer(fromPopState = false) {
  if (!isPlayerOpen) return;

  isPlayerOpen = false;
  switchToken++;

  if (iosCheckTimer) {
    clearTimeout(iosCheckTimer);
    iosCheckTimer = null;
  }

  videoA.pause();
  videoB.pause();
  bufferingIndicator.classList.remove("is-visible");
  iosSwipeOverlay.style.display = "none";
  rotateHint.style.display = "none";

  playerView.classList.remove("is-open");
  playerView.setAttribute("aria-hidden", "true");
  document.body.classList.remove("player-open");

  // 只解除橫向鎖定，保留 Android 全螢幕狀態，讓主頁也維持無網址列！
  unlockOrientationIfSupported();

  // iOS 返回主頁時保持捲動位置 >= 1px，避免 Safari 重新把網址列彈出來
  const restoreY = isIOSBrowser ? Math.max(1, savedHomeScrollY) : savedHomeScrollY;
  window.scrollTo({ top: restoreY, behavior: "instant" });

  if (!fromPopState && window.location.hash.startsWith("#drama=")) {
    try {
      window.history.back();
    } catch (e) {}
  }
}

resumeOverlay.addEventListener("click", () => {
  resumeOverlay.classList.add("is-hidden");
  activeVideo.muted = false;
  const p = activeVideo.play();
  if (p && typeof p.catch === "function") p.catch(() => {});
});

backHomeBtn.addEventListener("click", () => closeDramaPlayer(false));

window.addEventListener("popstate", () => {
  if (isPlayerOpen) {
    closeDramaPlayer(true);
  }
});

// ==================== 播放器 16:9 舞台與方向偵測 ====================
const TARGET_ASPECT = 16 / 9;
let wasLandscape = isLandscapeMode();

function resizePlayerStage() {
  const size = getViewportSize();
  const vw = size.vw;
  const vh = size.vh;

  if (isPlayerOpen) {
    playerView.style.width = vw + "px";
    playerView.style.height = vh + "px";

    let width, height;
    if (vw / vh > TARGET_ASPECT) {
      height = vh;
      width = Math.floor(vh * TARGET_ASPECT);
    } else {
      width = vw;
      height = Math.floor(vw / TARGET_ASPECT);
    }

    videoStage.style.width = width + "px";
    videoStage.style.height = height + "px";

    const nowLandscape = vw > vh;
    if (!nowLandscape && wasLandscape) {
      if (iosCheckTimer) {
        clearTimeout(iosCheckTimer);
        iosCheckTimer = null;
      }
      iosSwipeDismissed = false;
      iosSwipeOverlay.style.display = "none";
      if (isIOSBrowser) window.scrollTo(0, 0);
    } else if (nowLandscape && !wasLandscape) {
      iosSwipeDismissed = false;
      if (canFullscreen && isMobile && !isFullscreen()) {
        enterFullscreen(true);
      } else if (isIOSBrowser) {
        scheduleIOSFullscreenCheck();
      }
    } else if (nowLandscape && isIOSBrowser && !iosCheckTimer) {
      if (!isIOSUrlBarExpanded()) iosSwipeOverlay.style.display = "none";
    }

    wasLandscape = nowLandscape;
    rotateHint.style.display = (isMobile && !nowLandscape) ? "flex" : "none";
  } else {
    const nowLandscape = vw > vh;
    if (nowLandscape && !wasLandscape && canFullscreen && isMobile && !isFullscreen()) {
      // 主頁上偵測到 Android / iPad 轉成橫向時，立即嘗試進入全螢幕（不鎖方向，允許轉回直向）
      enterFullscreen(false);
    }
    wasLandscape = nowLandscape;
  }
}

// Chrome 安全機制若擋掉純旋轉觸發的全螢幕，在橫向時只要輕觸畫面任何位置即立刻自動補進全螢幕
function onLandscapeTapAutoFullscreen() {
  if (!canFullscreen || !isMobile || isFullscreen()) return;
  if (isLandscapeMode()) {
    enterFullscreen(isPlayerOpen);
  }
}

window.addEventListener("pointerup", onLandscapeTapAutoFullscreen, true);
window.addEventListener("touchend", onLandscapeTapAutoFullscreen, true);
window.addEventListener("click", onLandscapeTapAutoFullscreen, true);

function delayedResize() {
  resizePlayerStage();
  setTimeout(resizePlayerStage, 150);
  setTimeout(resizePlayerStage, 400);
}

window.addEventListener("resize", resizePlayerStage);
window.addEventListener("orientationchange", delayedResize);
document.addEventListener("fullscreenchange", delayedResize);
document.addEventListener("webkitfullscreenchange", delayedResize);
if (window.visualViewport) {
  window.visualViewport.addEventListener("resize", resizePlayerStage);
}

window.addEventListener("scroll", () => {
  if (isPlayerOpen) {
    if (isIOSBrowser && isLandscapeMode() && !isIOSUrlBarExpanded()) {
      iosSwipeOverlay.style.display = "none";
    }
  } else {
    updateActiveNavOnScroll();
  }
}, { passive: true });

iosSwipeDismiss.addEventListener("click", () => {
  iosSwipeDismissed = true;
  iosSwipeOverlay.style.display = "none";
});

// ==================== 劇目詳細資料全頁視圖 ====================
function renderDetailView(index) {
  const drama = DRAMAS[index];
  const copy = drama[currentLang];

  detailHeroBg.src = drama.heroImage;
  detailHeroBg.alt = copy.title;
  detailTitle.textContent = copy.title;
  detailRankNum.textContent = String(drama.rank);
  detailRankText.textContent = copy.rankText;
  detailDesc.textContent = copy.desc;

  detailEpisodesList.innerHTML = "";
  const episodes = drama.episodes || [];
  episodes.forEach((ep, epIndex) => {
    const epCopy = ep[currentLang] || ep.zh;
    const item = document.createElement("div");
    item.className = "episode-item";
    item.setAttribute("role", "button");
    item.setAttribute("tabindex", "0");
    item.innerHTML = `
      <div class="episode-thumb-wrap">
        <img class="episode-thumb" src="${ep.thumb}" alt="${epCopy.title}">
      </div>
      <div class="episode-info">
        <h3 class="episode-title">${epCopy.title}</h3>
        <p class="episode-desc">${epCopy.desc}</p>
      </div>
    `;
    item.addEventListener("click", () => {
      openDramaPlayer(index, epIndex, true);
    });
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        item.click();
      }
    });
    detailEpisodesList.appendChild(item);
  });
}

function openDetailModal(index) {
  modalDramaIndex = index;
  renderDetailView(index);
  homeMain.classList.add("is-hidden");
  detailView.classList.add("is-open");
  detailView.setAttribute("aria-hidden", "false");
  window.scrollTo({ top: isIOSBrowser ? 1 : 0, behavior: "instant" });
}

function closeDetailModal(restoreScroll = true) {
  detailView.classList.remove("is-open");
  detailView.setAttribute("aria-hidden", "true");
  homeMain.classList.remove("is-hidden");
  if (restoreScroll) {
    window.scrollTo({ top: isIOSBrowser ? 1 : 0, behavior: "instant" });
  }
}

heroPlayBtn.addEventListener("click", () => openDramaPlayer(activeDramaIndex));
heroInfoBtn.addEventListener("click", () => openDetailModal(activeDramaIndex));
detailPlayBtn.addEventListener("click", () => openDramaPlayer(modalDramaIndex));
detailCloseBtn.addEventListener("click", () => closeDetailModal(true));

function showToast(text) {
  toastMsg.textContent = text;
  toastMsg.classList.add("is-visible");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastMsg.classList.remove("is-visible");
  }, 2400);
}

// ==================== 初始化 ====================
applyLanguage("zh");
