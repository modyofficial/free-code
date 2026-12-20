(() => {
  "use strict";

  const BRIDGE = window.MixBridge || null;
  const STORAGE_KEY = "mix_free_code_state_v1";

  const I18N = {
    ar: {
      direct_banner_title: "⚡ اتصال مباشر (بدون لابتوب أو سيرفر)",
      direct_banner_desc: "اضغط على أي مزوّد مجاني وحط مفتاح API بتاعه — التطبيق بيتكلم مع سيرفرات المطورين مباشرة:",
      proxy_optional_note: "✓ الوضع المباشر (Direct) شغّال افتراضياً — مش محتاج تفتح أي سيرفر على اللابتوب! الإعدادات تحت اختيارية فقط.",
      configured: "مُفعّل",
      providers_label: "مزوّد",
      custom: "مخصص",
      search_providers: "ابحث عن مزوّد (NVIDIA, Groq, DeepSeek...)",
      filter_all: "الكل",
      filter_configured: "المُفعّل",
      filter_cloud: "سحابي",
      filter_local: "محلي",
      routing_title: "توجيه الموديلات (Model Routing)",
      routing_desc: "اختر الموديل الافتراضي وموديلات الفئات مع دعم التحويل التلقائي (Fallback) لو مزوّد وصل للحد أو توقف.",
      default_model: "الموديل الأساسي (Default)",
      fallback_title: "سلسلة البدائل (Fallback Chain)",
      fallback_desc: "عند حدوث خطأ 429 أو 5xx يتم الانتقال تلقائياً للموديل التالي.",
      add: "إضافة",
      gen_params: "إعدادات التوليد",
      save_apply: "حفظ وتطبيق",
      chat_placeholder: "اكتب رسالتك أو الكود...",
      proxy_title: "وضع سيرفر FCC (Proxy Mode)",
      proxy_desc: "اربط التطبيق بسيرفر Mix Free Code / Free Claude Code الشغال على الكمبيوتر أو VPS للتحكم الكامل.",
      use_proxy: "استخدام السيرفر في الشات",
      use_proxy_sub: "توجيه الطلبات عبر /v1/chat/completions الخاص بالسيرفر",
      server_url: "عنوان السيرفر (URL)",
      optional: "اختياري",
      test_conn: "فحص الاتصال",
      save: "حفظ",
      open_live_admin: "فتح لوحة الأدمن المباشرة للسيرفر",
      cli_title: "أوامر التشغيل السريعة (CLI)",
      cli_desc: "اضغط لنسخ الأمر وتشغيله على جهازك:",
      about_desc: "نسخة تطبيق أندرويد كاملة من Free Claude Code بهوية Mix — تدعم الـ61 مزوّد AI بنفس السيرفرات، مفاتيح متعددة مع Fallback تلقائي، وشات برمجي مباشر بدون قيود CORS.",
      backup_title: "النسخ الاحتياطي والبيانات",
      export_json: "تصدير الإعدادات",
      import_json: "استيراد نسخة",
      clear_all: "مسح جميع البيانات والمفاتيح",
      nav_providers: "المزودين",
      nav_models: "الموديلات",
      nav_chat: "الشات",
      nav_server: "السيرفر",
      nav_settings: "الإعدادات",
      base_url: "رابط السيرفر (Base URL)",
      api_keys_label: "مفاتيح API (مفتاح بكل سطر للـ Fallback)",
      get_key: "احصل على مفتاح ↗",
      selected_model: "الموديل الافتراضي",
      fetch_models: "جلب الموديلات ↻",
      delete_custom: "حذف المزوّد المخصص",
      add_custom_provider: "إضافة مزوّد مخصص (OpenAI-Compatible)",
      provider_name: "الاسم",
      sessions_title: "جلسات الشات والكود",
      new_session: "جلسة جديدة",
      edit: "تعديل",
      ready: "مُفعّل",
      not_set: "غير مفعّل",
      copied: "تم النسخ",
      saved: "تم الحفظ",
      empty_chat_title: "مرحباً بك في Mix Free Code",
      empty_chat_desc: "فعّل أي مزوّد من تبويب المزودين أو اربط سيرفر FCC، وبعدها ابدأ الشات والبرمجة فوراً.",
      no_model_alert: "أضف مفتاح API لمزوّد واحد على الأقل أو فعّل وضع السيرفر.",
      copy: "نسخ",
    },
    en: {
      direct_banner_title: "⚡ Direct Mode (No PC / No Server Needed)",
      direct_banner_desc: "Tap any free provider and paste your API key — connects straight to the developer servers:",
      proxy_optional_note: "✓ Direct mode is active by default — no laptop server required! Settings below are strictly optional.",
      configured: "Active",
      providers_label: "providers",
      custom: "Custom",
      search_providers: "Search providers (NVIDIA, Groq, DeepSeek...)",
      filter_all: "All",
      filter_configured: "Configured",
      filter_cloud: "Cloud",
      filter_local: "Local",
      routing_title: "Model Routing",
      routing_desc: "Choose your default and tier models with automatic fallback when a provider hits rate limits.",
      default_model: "Default Model",
      fallback_title: "Fallback Chain",
      fallback_desc: "Automatically switches to the next model on HTTP 429 or 5xx errors.",
      add: "Add",
      gen_params: "Generation Settings",
      save_apply: "Save & Apply",
      chat_placeholder: "Ask anything or paste code...",
      proxy_title: "FCC Proxy Server Mode",
      proxy_desc: "Connect this app to a running Mix Free Code / Free Claude Code server on your PC or VPS.",
      use_proxy: "Use Proxy Server for Chat",
      use_proxy_sub: "Route requests through /v1/chat/completions on your server",
      server_url: "Server URL",
      optional: "optional",
      test_conn: "Test Connection",
      save: "Save",
      open_live_admin: "Open Live Server Admin UI",
      cli_title: "Quick CLI Launchers",
      cli_desc: "Tap to copy and run on your desktop:",
      about_desc: "Standalone Android edition of Free Claude Code branded for Mix — all 61 AI providers with exact endpoints, multi-key fallback, and CORS-free streaming code chat.",
      backup_title: "Backup & Data",
      export_json: "Export Backup",
      import_json: "Import Backup",
      clear_all: "Clear All Data & Keys",
      nav_providers: "Providers",
      nav_models: "Models",
      nav_chat: "Chat",
      nav_server: "Server",
      nav_settings: "Settings",
      base_url: "Base URL",
      api_keys_label: "API Keys (one per line for fallback)",
      get_key: "Get Key ↗",
      selected_model: "Default Model",
      fetch_models: "Fetch Models ↻",
      delete_custom: "Delete Custom Provider",
      add_custom_provider: "Add Custom Provider (OpenAI-Compatible)",
      provider_name: "Name",
      sessions_title: "Code Sessions",
      new_session: "New Session",
      edit: "Edit",
      ready: "Active",
      not_set: "Not set",
      copied: "Copied",
      saved: "Saved",
      empty_chat_title: "Welcome to Mix Free Code",
      empty_chat_desc: "Configure any provider in the Providers tab or connect an FCC server to start coding.",
      no_model_alert: "Add an API key for at least one provider or enable Proxy Server mode.",
      copy: "Copy",
    }
  };

  const CLI_COMMANDS = [
    "fcc-server", "fcc-claude", "fcc-codex", "fcc-opencode",
    "fcc-cline", "fcc-pi", "fcc-hermes", "fcc-dsh",
    "fcc-grok", "fcc-muse", "fcc-aider", "fcc-agy"
  ];

  const defaultState = () => ({
    lang: "ar",
    providersConfig: {}, // { [id]: { baseUrl, keys: [], model, cachedModels: [] } }
    customProviders: [], // [ { id, name, baseUrl, apiFormat, defaultModel, local: false } ]
    routing: {
      defaultModel: "",
      opusModel: "",
      sonnetModel: "",
      haikuModel: "",
      fallbacks: [],
      systemPrompt: "You are Mix Free Code, an expert AI coding assistant. Write clean, accurate, well-structured code and concise explanations.",
      temperature: 0.4,
      maxTokens: 4096,
    },
    proxy: {
      enabled: false,
      url: "http://192.168.1.10:8082",
      token: "",
    },
    sessions: [
      { id: "s_" + Date.now(), name: "Session 1", messages: [] }
    ],
    activeSessionId: null,
  });

  function loadState() {
    let raw = "";
    try {
      if (BRIDGE && BRIDGE.getPref) raw = BRIDGE.getPref(STORAGE_KEY) || "";
      if (!raw) raw = localStorage.getItem(STORAGE_KEY) || "";
    } catch (_) {}
    if (!raw) {
      const s = defaultState();
      s.activeSessionId = s.sessions[0].id;
      return s;
    }
    try {
      const parsed = JSON.parse(raw);
      const base = defaultState();
      const merged = {
        ...base,
        ...parsed,
        routing: { ...base.routing, ...(parsed.routing || {}) },
        proxy: { ...base.proxy, ...(parsed.proxy || {}) },
        providersConfig: parsed.providersConfig || {},
        customProviders: parsed.customProviders || [],
        sessions: Array.isArray(parsed.sessions) && parsed.sessions.length ? parsed.sessions : base.sessions,
      };
      if (!merged.activeSessionId || !merged.sessions.some(x => x.id === merged.activeSessionId)) {
        merged.activeSessionId = merged.sessions[0].id;
      }
      return merged;
    } catch (_) {
      const s = defaultState();
      s.activeSessionId = s.sessions[0].id;
      return s;
    }
  }

  let state = loadState();
  let currentFilter = "all";
  let editingProviderId = null;
  let activeStreamId = null;
  let attachments = [];
  let chatMode = "chat";
  let editingMsgIdx = -1;

  function saveState() {
    const str = JSON.stringify(state);
    try { localStorage.setItem(STORAGE_KEY, str); } catch (_) {}
    try { if (BRIDGE && BRIDGE.savePref) BRIDGE.savePref(STORAGE_KEY, str); } catch (_) {}
  }

  const t = (k) => (I18N[state.lang] && I18N[state.lang][k]) || I18N.en[k] || k;

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => { el.hidden = true; }, 2200);
  }

  function copyText(text) {
    if (BRIDGE && BRIDGE.copyText) {
      BRIDGE.copyText(text);
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    showToast(t("copied"));
  }

  function openExternal(url) {
    if (!url) return;
    if (BRIDGE && BRIDGE.openExternal) BRIDGE.openExternal(url);
    else window.open(url, "_blank", "noopener");
  }

  // ===== HTTP & STREAMING BRIDGE (OkHttp on Android, fetch fallback in browser) =====
  const httpPending = new Map();
  const streamHandlers = new Map();

  window.__mixHttpResult = (reqId, payload) => {
    const resolver = httpPending.get(reqId);
    if (resolver) {
      httpPending.delete(reqId);
      resolver(payload);
    }
  };
  window.__mixStreamLine = (reqId, line) => {
    const h = streamHandlers.get(reqId);
    if (h && h.onLine) h.onLine(line);
  };
  window.__mixStreamDone = (reqId, status) => {
    const h = streamHandlers.get(reqId);
    streamHandlers.delete(reqId);
    if (h && h.onDone) h.onDone(status);
  };
  window.__mixStreamError = (reqId, status, err) => {
    const h = streamHandlers.get(reqId);
    streamHandlers.delete(reqId);
    if (h && h.onError) h.onError(status, err);
  };

  function nativeHttp(method, url, headers = {}, body = "") {
    const reqId = "h_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7);
    if (BRIDGE && BRIDGE.httpRequest) {
      return new Promise((resolve) => {
        httpPending.set(reqId, resolve);
        BRIDGE.httpRequest(reqId, method, url, JSON.stringify(headers), body || "");
      });
    }
    const start = Date.now();
    return fetch(url, {
      method,
      headers,
      body: (method === "POST" || method === "PUT") ? body : undefined,
    }).then(async (res) => ({
      ok: res.ok,
      status: res.status,
      latencyMs: Date.now() - start,
      body: await res.text(),
    })).catch((err) => ({
      ok: false,
      status: 0,
      latencyMs: Date.now() - start,
      error: err.message,
      body: "",
    }));
  }

  function nativeStream(url, headers, body, { onLine, onDone, onError }) {
    const reqId = "s_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7);
    activeStreamId = reqId;
    if (BRIDGE && BRIDGE.streamRequest) {
      streamHandlers.set(reqId, { onLine, onDone, onError });
      BRIDGE.streamRequest(reqId, url, JSON.stringify(headers), body);
      return reqId;
    }
    // Browser fallback
    fetch(url, { method: "POST", headers, body }).then(async (res) => {
      if (!res.ok) {
        onError(res.status, await res.text());
        return;
      }
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let buf = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        const lines = buf.split("\n");
        buf = lines.pop() || "";
        for (const l of lines) if (l.trim()) onLine(l.trim());
      }
      if (buf.trim()) onLine(buf.trim());
      onDone(res.status);
    }).catch((err) => onError(0, err.message));
    return reqId;
  }

  function cancelActiveStream() {
    if (!activeStreamId) return;
    if (BRIDGE && BRIDGE.cancelStream) BRIDGE.cancelStream(activeStreamId);
    streamHandlers.delete(activeStreamId);
    activeStreamId = null;
    setStreamingUI(false);
  }

  // ===== PROVIDER HELPERS =====
  function getAllProviders() {
    return [...(window.MIX_PROVIDERS || []), ...(state.customProviders || [])];
  }

  function getProvider(id) {
    return getAllProviders().find(p => p.id === id) || null;
  }

  function getProviderCfg(id) {
    const p = getProvider(id);
    const saved = state.providersConfig[id] || {};
    return {
      baseUrl: saved.baseUrl !== undefined && saved.baseUrl !== "" ? saved.baseUrl : (p ? p.baseUrl : ""),
      keys: Array.isArray(saved.keys) ? saved.keys.filter(Boolean) : [],
      model: saved.model || (p ? p.defaultModel : ""),
      cachedModels: Array.isArray(saved.cachedModels) ? saved.cachedModels : [],
    };
  }

  function isProviderConfigured(p) {
    const cfg = getProviderCfg(p.id);
    if (p.local) return Boolean(cfg.baseUrl);
    return cfg.keys.length > 0;
  }

  function getConfiguredModelRefs() {
    const refs = [];
    for (const p of getAllProviders()) {
      const cfg = getProviderCfg(p.id);
      if (cfg.keys.length > 0 || (p.local && state.providersConfig[p.id]?.baseUrl)) {
        const set = new Set();
        if (cfg.model) set.add(cfg.model);
        if (p.defaultModel) set.add(p.defaultModel);
        for (const m of cfg.cachedModels.slice(0, 120)) set.add(m);
        for (const m of set) {
          refs.push({ ref: `${p.id}/${m}`, label: `${p.name} · ${m}` });
        }
      }
    }
    return refs;
  }

  function parseModelRef(ref) {
    if (!ref || !ref.includes("/")) return null;
    const idx = ref.indexOf("/");
    return { providerId: ref.slice(0, idx), model: ref.slice(idx + 1) };
  }

  // ===== LANGUAGE & NAVIGATION =====
  function applyLang() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
    document.getElementById("langToggleBtn").textContent = state.lang === "ar" ? "EN" : "ع";
    document.querySelectorAll("[data-i18n]").forEach(el => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    updateModeBadge();
    renderProviders();
    renderModelsView();
    renderChatHeader();
    renderChatMessages();
  }

  function updateModeBadge() {
    const badge = document.getElementById("modeBadgeBtn");
    const total = getAllProviders().length;
    const active = getAllProviders().filter(isProviderConfigured).length;
    document.getElementById("statConfigured").textContent = active;
    document.getElementById("statTotal").textContent = total;
    document.getElementById("statusSub").textContent = state.proxy.enabled
      ? `Proxy Mode · ${state.proxy.url}`
      : `v1.0.0 · ${active}/${total} ${state.lang === "ar" ? "مُفعّل" : "active"}`;
    badge.textContent = state.proxy.enabled ? "Proxy" : "Direct";
    badge.classList.toggle("proxy-on", Boolean(state.proxy.enabled));
  }

  function switchView(viewName) {
    document.querySelectorAll(".view").forEach(v => {
      const match = v.id === `view-${viewName}`;
      v.hidden = !match;
      v.classList.toggle("active", match);
    });
    document.querySelectorAll(".nav-item").forEach(b => {
      b.classList.toggle("active", b.dataset.view === viewName);
    });
    document.querySelector(".main-content").classList.toggle("chat-mode", viewName === "chat");
    if (viewName === "models") renderModelsView();
    if (viewName === "chat") {
      renderChatHeader();
      renderChatMessages();
    }
    if (viewName === "server") renderServerView();
  }

  // ===== RENDER PROVIDERS =====
  function renderProviders() {
    const q = (document.getElementById("providerSearch").value || "").trim().toLowerCase();
    const list = document.getElementById("providerList");
    const all = getAllProviders().filter(p => {
      const cfgd = isProviderConfigured(p);
      if (currentFilter === "configured" && !cfgd) return false;
      if (currentFilter === "cloud" && p.local) return false;
      if (currentFilter === "local" && !p.local) return false;
      if (q) {
        return p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || (p.baseUrl || "").toLowerCase().includes(q);
      }
      return true;
    });

    // Sort configured first
    all.sort((a, b) => Number(isProviderConfigured(b)) - Number(isProviderConfigured(a)));

    list.innerHTML = all.map(p => {
      const cfg = getProviderCfg(p.id);
      const isOn = isProviderConfigured(p);
      const iconSrc = p.logo ? `providers/${p.logo}` : "mix-logo.png";
      const badgeHtml = p.local
        ? `<span class="badge local">LOCAL</span>`
        : (cfg.keys.length > 0 ? `<span class="badge keys">${cfg.keys.length} key${cfg.keys.length > 1 ? "s" : ""}</span>` : `<span class="badge">${(p.apiFormat || "openai").toUpperCase()}</span>`);
      const statusText = isOn ? t("ready") : t("not_set");
      const urlDisplay = (cfg.baseUrl || "").replace(/^https?:\/\//, "");
      return `
        <article class="provider-card ${isOn ? "configured" : ""}" data-pid="${p.id}">
          <div class="pc-top">
            <div class="pc-title-wrap">
              <img class="pc-logo" src="${iconSrc}" alt="" onerror="this.src='mix-logo.png'" />
              <div class="pc-name">${escapeHtml(p.name)}</div>
            </div>
          </div>
          <div class="pc-status ${isOn ? "on" : ""}">${statusText}</div>
          <div class="pc-url">${escapeHtml(urlDisplay || "Custom URL")}</div>
          <div class="pc-foot">
            <span class="pc-edit-btn">${t("edit")}</span>
            ${badgeHtml}
          </div>
        </article>`;
    }).join("");

    list.querySelectorAll(".provider-card").forEach(card => {
      card.addEventListener("click", () => openProviderModal(card.dataset.pid));
    });
  }

  function openProviderModal(pid) {
    const p = getProvider(pid);
    if (!p) return;
    editingProviderId = pid;
    const cfg = getProviderCfg(pid);
    document.getElementById("pmLogo").src = p.logo ? `providers/${p.logo}` : "mix-logo.png";
    document.getElementById("pmName").textContent = p.name;
    document.getElementById("pmFormat").textContent = (p.apiFormat || "openai").toUpperCase();
    document.getElementById("pmBaseUrl").value = cfg.baseUrl;
    document.getElementById("pmKeys").value = cfg.keys.join("\n");
    document.getElementById("pmModel").value = cfg.model;
    document.getElementById("pmStatus").hidden = true;
    document.getElementById("pmGetKeyBtn").hidden = !p.credentialUrl;
    document.getElementById("pmDeleteBtn").hidden = !state.customProviders.some(c => c.id === pid);
    renderModelChips(cfg.cachedModels);
    document.getElementById("providerModal").hidden = false;
  }

  function renderModelChips(models) {
    const dl = document.getElementById("pmModelsDatalist");
    const chips = document.getElementById("pmModelsChips");
    const arr = Array.isArray(models) ? models.slice(0, 60) : [];
    dl.innerHTML = arr.map(m => `<option value="${escapeAttr(m)}"></option>`).join("");
    chips.innerHTML = arr.slice(0, 24).map(m => `<button type="button" class="model-chip" data-m="${escapeAttr(m)}">${escapeHtml(m)}</button>`).join("");
    chips.querySelectorAll(".model-chip").forEach(btn => {
      btn.addEventListener("click", () => {
        document.getElementById("pmModel").value = btn.dataset.m;
      });
    });
  }

  function setStatusBox(id, ok, text) {
    const box = document.getElementById(id);
    box.hidden = false;
    box.className = "status-box " + (ok ? "ok" : "err");
    box.textContent = text;
  }

  async function fetchProviderModels(pid, baseUrl, apiKey
