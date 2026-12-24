// ==================== 3 部互動影片流程設定 ====================
// 按鈕位置 (left, top, width, height) 均為相對於 1920x1080 畫面的百分比 (%)
// 網址加上 ?debug=1 可在畫面上顯示所有按鈕的紫色虛線框方便微調座標
const DRAMA_FLOWS = {
  "love-letter": {
    title: "寄不出的情書",
    badge: "互動防騙短劇・第 1 部",
    startNode: 0,
    nodes: [
      {
        // Video Grp 1 (1.mp4)
        src: "videos/love-letter/1.mp4",
        poster: "videos/love-letter/1 - frame at 0m0s.jpg",
        hotspots: [
          {
            label: "Next -> 2.mp4",
            left: 56.7,
            top: 76.4,
            width: 16.0,
            height: 11.3,
            nextNode: 1,
          },
        ],
      },
      {
        // Video Grp 2 (2.mp4)
        src: "videos/love-letter/2.mp4",
        poster: "videos/love-letter/2 - frame at 0m0s.jpg",
        hotspots: [
          {
            label: "Option 1 -> 3.mp4",
            left: 14.3,
            top: 70.2,
            width: 19.5,
            height: 16.2,
            nextNode: 2,
          },
          {
            label: "Option 2 -> 3.mp4",
            left: 64.9,
            top: 70.2,
            width: 19.5,
            height: 16.2,
            nextNode: 2,
          },
        ],
      },
      {
        // Video Grp 3 (3.mp4)
        src: "videos/love-letter/3.mp4",
        poster: "videos/love-letter/3 - frame at 0m0s.jpg",
        hotspots: [
          {
            label: "Next -> 4.mp4",
            left: 58.6,
            top: 77.8,
            width: 16.2,
            height: 9.2,
            nextNode: 3,
          },
        ],
      },
      {
        // Video Grp 4 (4.mp4)
        src: "videos/love-letter/4.mp4",
        poster: "videos/love-letter/4 - frame at 0m0s.jpg",
        hotspots: [
          {
            label: "Replay -> 1.mp4",
            left: 75.0,
            top: 80.8,
            width: 25.0,
            height: 19.2,
            nextNode: 0,
            showOnEnded: true,
          },
        ],
      },
    ],
  },

  "an-cun-bank": {
    title: "安存錢莊",
    badge: "互動古裝短劇・第 2 部",
    startNode: 0,
    nodes: [
      {
        src: "videos/an-cun-bank/1.mp4",
        poster: "assets/hero-2.svg",
        hotspots: [],
      },
    ],
  },

  "ai-deposit": {
    title: "滅世AI與百年定存",
    badge: "互動科幻短劇・第 3 部",
    startNode: 0,
    nodes: [
      {
        src: "videos/ai-deposit/1.mp4",
        poster: "assets/hero-3.svg",
        hotspots: [],
      },
    ],
  },
};

// ==================== 初始化參數與 DOM ====================
const params = new URLSearchParams(window.location.search);
const dramaId = params.get("drama") || "love-letter";
const isDebug = params.get("debug") === "1";
const flow = DRAMA_FLOWS[dramaId] || DRAMA_FLOWS["love-letter"];

if (isDebug) {
  document.body.classList.add("debug-hotspots");
}
document.title = flow.title;

const container = document.getElementById("player-container");
const videoStage = document.getElementById("video-stage");
const videoA = document.getElementById("video-a");
const videoB = document.getElementById("video-b");
const hotspotsLayer = document.getElementById("hotspots-layer");
const startScreen = document.getElementById("start-screen");
const startBadge = document.getElementById("start-badge");
const startTitle = document.getElementById("start-title");
const tapToStartBtn = document.getElementById("tap-to-start");
const backHomeBtn = document.getElementById("back-home-btn");
const bufferingIndicator = document.getElementById("buffering-indicator");
const rotateHint = document.getElementById("rotate-hint");
const iosSwipeOverlay = document.getElementById("ios-swipe-overlay");
const iosSwipeDismiss = document.getElementById("ios-swipe-dismiss");

startTitle.textContent = flow.title;
startBadge.textContent = flow.badge || "互動短劇";

let activeVideo = videoA;
let standbyVideo = videoB;
let currentNodeIndex = flow.startNode || 0;
let hasStarted = false;
let switchToken = 0;

// ==================== 影片播放與雙層無縫切換 ====================
function getUniqueNextNodes(node) {
  const set = new Set();
  (node.hotspots || []).forEach((h) => {
    if (typeof h.nextNode === "number" && h.nextNode !== currentNodeIndex) {
      set.add(h.nextNode);
    }
  });
  return Array.from(set);
}

function preloadStandbyIfSingleBranch(node) {
  const nextIndices = getUniqueNextNodes(node);
  if (nextIndices.length >= 1) {
    const nextNode = flow.nodes[nextIndices[0]];
    if (nextNode && standbyVideo.dataset.nodeIndex !== String(nextIndices[0])) {
      standbyVideo.pause();
      standbyVideo.poster = nextNode.poster || "";
      standbyVideo.src = nextNode.src;
      standbyVideo.dataset.nodeIndex = String(nextIndices[0]);
      standbyVideo.load();
    }
  }
}

function renderHotspots(node, isEnded) {
  hotspotsLayer.innerHTML = "";
  (node.hotspots || []).forEach((h) => {
    if (h.showOnEnded && !isEnded) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "hotspot-btn";
    btn.style.left = h.left + "%";
    btn.style.top = h.top + "%";
    btn.style.width = h.width + "%";
    btn.style.height = h.height + "%";
    btn.setAttribute("aria-label", h.label || "Option");
    if (isDebug) {
      btn.textContent = h.label || "";
    }

    btn.addEventListener("click", () => {
      playNode(h.nextNode);
    });

    hotspotsLayer.appendChild(btn);
  });
}

function waitForFirstFrame(videoEl, token, onReady) {
  let done = false;
  function finish() {
    if (done || token !== switchToken) return;
    done = true;
    onReady();
  }

  if (typeof videoEl.requestVideoFrameCallback === "function") {
    videoEl.requestVideoFrameCallback(() => finish());
  } else {
    videoEl.addEventListener("playing", finish, { once: true });
    videoEl.addEventListener("timeupdate", finish, { once: true });
  }

  setTimeout(finish, 300);
}

function playNode(nodeIndex) {
  const node = flow.nodes[nodeIndex];
  if (!node) return;

  const myToken = ++switchToken;
  currentNodeIndex = nodeIndex;

  const useStandby = standbyVideo.dataset.nodeIndex === String(nodeIndex) && !!standbyVideo.src;
  const nextVideo = standbyVideo;
  const prevVideo = activeVideo;

  if (!useStandby) {
    nextVideo.pause();
    nextVideo.poster = node.poster || "";
    nextVideo.src = node.src;
    nextVideo.dataset.nodeIndex = String(nodeIndex);
  }

  nextVideo.currentTime = 0;
  nextVideo.muted = false;
  nextVideo.playbackRate = 1.0;

  renderHotspots(node, false);

  const playPromise = nextVideo.play();
  if (playPromise && typeof playPromise.catch === "function") {
    playPromise.catch(() => {
      startScreen.classList.remove("is-hidden");
    });
  }

  waitForFirstFrame(nextVideo, myToken, () => {
    nextVideo.classList.add("is-front");
    prevVideo.classList.remove("is-front");
    prevVideo.pause();

    activeVideo = nextVideo;
    standbyVideo = prevVideo;

    preloadStandbyIfSingleBranch(node);
  });
}

function initFirstNode() {
  const firstNode = flow.nodes[currentNodeIndex];
  if (!firstNode) return;

  activeVideo.poster = firstNode.poster || "";
  activeVideo.src = firstNode.src;
  activeVideo.dataset.nodeIndex = String(currentNodeIndex);
  activeVideo.load();

  preloadStandbyIfSingleBranch(firstNode);
}

function attachVideoEvents(videoEl) {
  videoEl.addEventListener("ended", () => {
    if (videoEl !== activeVideo) return;
    const node = flow.nodes[currentNodeIndex];
    if (node) {
      renderHotspots(node, true);
    }
  });

  videoEl.addEventListener("waiting", () => {
    if (videoEl === activeVideo && hasStarted) {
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

// ==================== 16:9 響應式 + Android/iOS 全螢幕控制 ====================
const ua = navigator.userAgent || "";
const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const isAndroid = /Android/i.test(ua);
const isMobile = isIOS || isAndroid;
const isStandalone = window.navigator.standalone === true || window.matchMedia("(display-mode: standalone)").matches;
const canFullscreen = !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
const isIOSBrowser = isIOS && !canFullscreen && !isStandalone;

let iosSwipeDismissed = false;
let iosCheckTimer = null;

if (isIOSBrowser) {
  document.documentElement.classList.add("ios-browser");
}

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

function enterFullscreen(shouldLockLandscape) {
  if (!canFullscreen) return;
  if (isFullscreen()) {
    if (shouldLockLandscape) lockLandscapeIfSupported();
    return;
  }
  const req = container.requestFullscreen || container.webkitRequestFullscreen;
  if (req) {
    try {
      const p = req.call(container, { navigationUI: "hide" });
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

function exitFullscreenAndUnlock() {
  try {
    if (screen.orientation && typeof screen.orientation.unlock === "function") {
      screen.orientation.unlock();
    }
  } catch (e) {}

  if (isFullscreen()) {
    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    if (exit) {
      try {
        const p = exit.call(document);
        if (p && typeof p.catch === "function") p.catch(() => {});
      } catch (e) {}
    }
  }
}

// 點擊 Start Page 的「開始體驗」按鈕：同頁不跳轉 -> Android/iPad 立刻全螢幕(Android 自動轉橫) + 有聲開播
tapToStartBtn.addEventListener("click", () => {
  hasStarted = true;
  startScreen.classList.add("is-hidden");

  // 1. Android / iPadOS：在點擊手勢內直接進入全螢幕，Android 同步自動鎖定橫向
  if (canFullscreen && isMobile) {
    enterFullscreen(true);
  } else if (isIOSBrowser && isLandscapeMode()) {
    scheduleIOSFullscreenCheck();
  }

  // 2. 立即渲染熱區並同步開始有聲播放
  const node = flow.nodes[currentNodeIndex];
  renderHotspots(node, false);

  activeVideo.muted = false;
  activeVideo.playbackRate = 1.0;
  const p = activeVideo.play();
  if (p && typeof p.catch === "function") {
    p.catch(() => {});
  }
});

backHomeBtn.addEventListener("click", () => {
  videoA.pause();
  videoB.pause();
  exitFullscreenAndUnlock();
  if (document.referrer && document.referrer.indexOf(window.location.host) !== -1) {
    window.history.back();
  } else {
    window.location.href = "index.html";
  }
});

function isIOSUrlBarExpanded() {
  const size = getViewportSize();
  const screenShortSide = Math.min(window.screen.width, window.screen.height);
  return size.vh < screenShortSide - 65;
}

function checkAndShowIOSSwipeOverlay() {
  if (!isIOSBrowser || iosSwipeDismissed || !isLandscapeMode()) {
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
  if (!isIOSBrowser) return;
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

function tryAutoFullscreenOnLandscape() {
  if (!isMobile || !isLandscapeMode()) return;
  if (canFullscreen) {
    if (!isFullscreen()) enterFullscreen(false);
  } else if (isIOSBrowser) {
    scheduleIOSFullscreenCheck();
  }
}

function onLandscapeGesture() {
  if (!isMobile || !isLandscapeMode()) return;
  if (canFullscreen && !isFullscreen()) {
    enterFullscreen(false);
  }
}

window.addEventListener("pointerup", onLandscapeGesture, true);
window.addEventListener("touchend", onLandscapeGesture, true);
window.addEventListener("click", onLandscapeGesture, true);

iosSwipeDismiss.addEventListener("click", () => {
  iosSwipeDismissed = true;
  iosSwipeOverlay.style.display = "none";
});

const TARGET_ASPECT = 16 / 9;
let wasLandscape = isLandscapeMode();

function resizeStage() {
  const size = getViewportSize();
  const vw = size.vw;
  const vh = size.vh;

  container.style.width = vw + "px";
  container.style.height = vh + "px";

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
    tryAutoFullscreenOnLandscape();
  } else if (nowLandscape && isIOSBrowser && !iosCheckTimer) {
    if (!isIOSUrlBarExpanded()) iosSwipeOverlay.style.display = "none";
  }

  wasLandscape = nowLandscape;
  rotateHint.style.display = (isMobile && !nowLandscape) ? "flex" : "none";
}

function delayedResize() {
  resizeStage();
  setTimeout(resizeStage, 150);
  setTimeout(resizeStage, 400);
}

window.addEventListener("resize", resizeStage);
window.addEventListener("orientationchange", delayedResize);
window.addEventListener("scroll", () => {
  if (isIOSBrowser && isLandscapeMode() && !isIOSUrlBarExpanded()) {
    iosSwipeOverlay.style.display = "none";
  }
}, { passive: true });
document.addEventListener("fullscreenchange", delayedResize);
document.addEventListener("webkitfullscreenchange", delayedResize);
if (window.visualViewport) {
  window.visualViewport.addEventListener("resize", resizeStage);
}

initFirstNode();
resizeStage();
tryAutoFullscreenOnLandscape();
