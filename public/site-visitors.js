/* DGI visits v2: anonymous browsers and pageviews, isolated by site. */
(() => {
  "use strict";
  if (
    window.__dgiVisitsV2 ||
    !["dgipick.com", "kfarmai.com", "dgilink.com"].includes(location.hostname)
  )
    return;
  window.__dgiVisitsV2 = true;
  const endpoint = "https://dgipick.com/wp-json/dgi-visits/v2/summary";
  const key = "dgi-site-visitors-v2";
  const pattern = /^[a-f0-9]{32}\.[a-f0-9]{64}$/;
  const number = new Intl.NumberFormat("ko-KR");
  let latest;
  let identityPromise;
  let queue = Promise.resolve();
  let path = location.pathname;
  const id = () =>
    Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) =>
      b.toString(16).padStart(2, "0"),
    ).join("");
  const optedOut = () =>
    navigator.globalPrivacyControl === true ||
    ["1", "yes"].includes(navigator.doNotTrack) ||
    document.body.classList.contains("logged-in");
  function valid(data) {
    return (
      data?.version === 2 &&
      ["todayVisitors", "totalVisitors", "todayViews", "totalViews"].every(
        (k) => Number.isSafeInteger(data[k]) && data[k] >= 0,
      )
    );
  }
  function render() {
    if (!latest) return;
    for (const target of document.querySelectorAll("[data-dgi-site-visitors]")) {
      const visitors = target.querySelector("[data-dgi-visitors]");
      const views = target.querySelector("[data-dgi-views]");
      if (visitors)
        visitors.textContent = `오늘 ${number.format(latest.todayVisitors)}\u00a0\u00a0\u00a0전체 ${number.format(latest.totalVisitors)}`;
      if (views)
        views.textContent = `페이지뷰 오늘 ${number.format(latest.todayViews)} · 전체 ${number.format(latest.totalViews)}`;
      target.title = `익명 브라우저 기준 · 한국시간 · ${latest.since} 집계 시작`;
    }
  }
  async function api(body) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        credentials: "omit",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error("Statistics unavailable");
      const data = await response.json();
      if (!valid(data)) throw new Error("Invalid statistics");
      return data;
    } finally {
      clearTimeout(timeout);
    }
  }
  async function getIdentity() {
    // Fail closed when persistent browser storage is unavailable.
    const existing = localStorage.getItem(key);
    if (pattern.test(existing || "")) return existing;
    localStorage.setItem(key + "-check", "1");
    localStorage.removeItem(key + "-check");
    const data = await api({ action: "identify" });
    if (!pattern.test(data.token || "")) throw new Error("Invalid identity");
    localStorage.setItem(key, data.token);
    return data.token;
  }
  function identity() {
    if (!identityPromise) {
      identityPromise = navigator.locks?.request
        ? navigator.locks.request(key, getIdentity)
        : getIdentity();
      identityPromise.catch(() => {
        identityPromise = undefined;
      });
    }
    return identityPromise;
  }
  async function count(event) {
    try {
      if (optedOut() || !window.crypto?.getRandomValues) {
        latest = await api({ action: "read" });
      } else {
        const token = await identity();
        const body = { action: "view", token, event };
        // Reuse one event on a network retry so a lost response cannot double-count.
        try {
          latest = await api(body);
        } catch (_) {
          latest = await api(body);
        }
      }
    } catch (_) {
      // Preserve real last-known values; never replace a failure with a made-up zero.
      try {
        latest = await api({ action: "read" });
      } catch (_) {
        /* Keep placeholders. */
      }
    }
    render();
  }
  function navigate() {
    if (document.visibilityState !== "visible") return;
    const event = window.crypto?.getRandomValues ? id() : "";
    queue = queue.then(() => count(event));
  }
  function routeChanged() {
    if (location.pathname === path) return;
    path = location.pathname;
    navigate();
  }
  function start() {
    render();
    // React may mount a new counter after navigation; only observe added counter nodes.
    new MutationObserver((records) => {
      if (
        records.some((record) =>
          [...record.addedNodes].some(
            (node) =>
              node.nodeType === 1 &&
              (node.matches?.("[data-dgi-site-visitors]") ||
                node.querySelector?.("[data-dgi-site-visitors]")),
          ),
        )
      )
        render();
    }).observe(document.body, { childList: true, subtree: true });
    for (const method of ["pushState", "replaceState"]) {
      const original = history[method];
      history[method] = function (...args) {
        const result = original.apply(this, args);
        routeChanged();
        return result;
      };
    }
    addEventListener("popstate", routeChanged);
    if (document.visibilityState === "visible") navigate();
    else
      document.addEventListener("visibilitychange", function visible() {
        if (document.visibilityState !== "visible") return;
        document.removeEventListener("visibilitychange", visible);
        navigate();
      });
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
})();
