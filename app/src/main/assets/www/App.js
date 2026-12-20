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
      : `v2.0.0 · ${active}/${total} ${state.lang === "ar" ? "مُفعّل" : "active"}`;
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

  async function fetchProviderModels(pid, baseUrl, apiKey) {
    const p = getProvider(pid);
    if (!p) return { ok: false, error: "Unknown provider" };
    const cleanBase = baseUrl.replace(/\/+$/, "");
    let url = `${cleanBase}/models`;
    const headers = {};
    if (p.apiFormat === "gemini") {
      url = `${cleanBase}/models?key=${encodeURIComponent(apiKey)}`;
    } else if (p.apiFormat === "anthropic") {
      headers["x-api-key"] = apiKey;
      headers["anthropic-version"] = "2023-06-01";
    } else if (apiKey) {
      headers["Authorization"] = `Bearer ${apiKey}`;
    }

    const res = await nativeHttp("GET", url, headers);
    if (!res.ok) {
      return { ok: false, latencyMs: res.latencyMs, error: `HTTP ${res.status}: ${(res.error || res.body || "").slice(0, 180)}` };
    }
    try {
      const json = JSON.parse(res.body);
      let models = [];
      if (Array.isArray(json.data)) models = json.data.map(m => m.id).filter(Boolean);
      else if (Array.isArray(json.models)) models = json.models.map(m => (m.name || m.id || "").replace(/^models\//, "")).filter(Boolean);
      return { ok: true, latencyMs: res.latencyMs, models };
    } catch (e) {
      return { ok: true, latencyMs: res.latencyMs, models: [] };
    }
  }

  // ===== MODELS VIEW =====
  function renderModelsView() {
    const refs = getConfiguredModelRefs();
    const optsHtml = refs.length
      ? refs.map(r => `<option value="${escapeAttr(r.ref)}">${escapeHtml(r.label)}</option>`).join("")
      : `<option value="">— ${t("no_model_alert")} —</option>`;

    ["defaultModelSelect", "opusModelSelect", "sonnetModelSelect", "haikuModelSelect"].forEach((id, idx) => {
      const el = document.getElementById(id);
      const val = [state.routing.defaultModel, state.routing.opusModel, state.routing.sonnetModel, state.routing.haikuModel][idx];
      el.innerHTML = optsHtml;
      if (val && refs.some(r => r.ref === val)) el.value = val;
      else if (refs.length && !val) el.value = refs[0].ref;
    });

    document.getElementById("systemPromptInput").value = state.routing.systemPrompt || "";
    document.getElementById("tempInput").value = state.routing.temperature;
    document.getElementById("tempVal").textContent = state.routing.temperature;
    document.getElementById("maxTokensInput").value = state.routing.maxTokens;

    const fbList = document.getElementById("fallbackList");
    fbList.innerHTML = (state.routing.fallbacks || []).map((fb, i) => `
      <div class="fallback-item">
        <span class="fb-idx">${i + 1}</span>
        <select data-idx="${i}">${optsHtml}</select>
        <button type="button" data-del="${i}">×</button>
      </div>
    `).join("");

    fbList.querySelectorAll("select").forEach(sel => {
      const i = Number(sel.dataset.idx);
      if (state.routing.fallbacks[i]) sel.value = state.routing.fallbacks[i];
      sel.addEventListener("change", () => {
        state.routing.fallbacks[i] = sel.value;
        saveState();
      });
    });
    fbList.querySelectorAll("button[data-del]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.routing.fallbacks.splice(Number(btn.dataset.del), 1);
        saveState();
        renderModelsView();
      });
    });
  }

  // ===== SERVER VIEW =====
  function renderServerView() {
    document.getElementById("useProxyToggle").checked = Boolean(state.proxy.enabled);
    document.getElementById("proxyUrlInput").value = state.proxy.url || "";
    document.getElementById("proxyTokenInput").value = state.proxy.token || "";

    const grid = document.getElementById("cliCommandsGrid");
    grid.innerHTML = CLI_COMMANDS.map(cmd => `
      <button class="cmd-btn" type="button" data-cmd="${cmd}">
        <span>${cmd}</span>
        <span style="color:var(--text-muted);font-size:10px">⧉</span>
      </button>
    `).join("");
    grid.querySelectorAll(".cmd-btn").forEach(b => {
      b.addEventListener("click", () => copyText(b.dataset.cmd));
    });
  }

  // ===== CHAT & SESSIONS =====
  function getActiveSession() {
    return state.sessions.find(s => s.id === state.activeSessionId) || state.sessions[0];
  }

  function resolvePrimaryModelRef() {
    if (state.proxy.enabled) return state.routing.defaultModel || "proxy/default";
    if (state.routing.defaultModel) {
      const parsed = parseModelRef(state.routing.defaultModel);
      if (parsed && getProvider(parsed.providerId)) return state.routing.defaultModel;
    }
    const refs = getConfiguredModelRefs();
    return refs.length ? refs[0].ref : "";
  }

  function renderChatHeader() {
    const s = getActiveSession();
    document.getElementById("currentSessionName").textContent = s ? s.name : "Chat";
    const ref = resolvePrimaryModelRef();
    document.getElementById("chatModelPill").textContent = state.proxy.enabled
      ? `Proxy: ${ref || "auto"}`
      : (ref ? ref.split("/").slice(1).join("/").slice(0, 22) : t("selected_model"));
  }

  function renderChatMessages() {
    const wrap = document.getElementById("chatMessages");
    const s = getActiveSession();
    if (!s || !s.messages.length) {
      wrap.innerHTML = `
        <div class="chat-empty">
          <img src="mix-logo.png" alt="Mix" />
          <h3>${t("empty_chat_title")}</h3>
          <p>${t("empty_chat_desc")}</p>
        </div>`;
      return;
    }

    wrap.innerHTML = s.messages.map((m, idx) => {
      if (m.role === "user") {
        const thumbs = (Array.isArray(m.media) && m.media.some(x => x.kind === "image"))
          ? `<div class="msg-thumbs">${m.media.filter(x => x.kind === "image").map(x => `<img src="${x.dataUrl}" alt="" />`).join("")}</div>`
          : "";
        const badges = (Array.isArray(m.media) && m.media.some(x => x.kind !== "image"))
          ? `<div style="margin-bottom:4px;font-size:11px;color:#fdba74;">${m.media.filter(x => x.kind !== "image").map(x => escapeHtml(x.name)).join(" · ")}</div>`
          : "";
        if (editingMsgIdx === idx) {
          return `
            <div class="msg-user-wrap">
              <textarea id="editMsgArea" class="edit-box" rows="3">${escapeHtml(m.content)}</textarea>
              <div class="msg-user-actions">
                <button type="button" class="btn-primary btn-sm" data-save-edit="${idx}">حفظ وإرسال</button>
                <button type="button" class="btn-secondary btn-sm" data-cancel-edit="1">إلغاء</button>
              </div>
            </div>`;
        }
        return `
          <div class="msg-user-wrap">
            <div class="msg-bubble user">${thumbs}${badges}${escapeHtml(m.content)}</div>
            <div class="msg-user-actions">
              <button type="button" class="msg-mini-btn" data-edit-idx="${idx}">✏️ تعديل</button>
              <button type="button" class="msg-mini-btn" data-copy-idx="${idx}">${t("copy")}</button>
            </div>
          </div>`;
      }
      return `
        <div class="msg-bubble assistant" data-midx="${idx}">
          <div class="msg-meta">
            <span>${escapeHtml(m.model || "Mix Free Code")}</span>
            <button class="msg-copy-btn" type="button" data-copy-idx="${idx}">${t("copy")}</button>
          </div>
          <div class="msg-content">${renderMarkdown(m.content || (m.streaming ? "..." : ""))}</div>
        </div>`;
    }).join("");

    bindCopyButtons(wrap, s);
    wrap.scrollTop = wrap.scrollHeight;
  }

  function bindCopyButtons(container, session) {
    container.querySelectorAll("[data-edit-idx]").forEach(btn => {
      btn.addEventListener("click", () => {
        editingMsgIdx = Number(btn.dataset.editIdx);
        renderChatMessages();
        const ta = document.getElementById("editMsgArea");
        if (ta) { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }
      });
    });
    container.querySelectorAll("[data-cancel-edit]").forEach(btn => {
      btn.addEventListener("click", () => {
        editingMsgIdx = -1;
        renderChatMessages();
      });
    });
    container.querySelectorAll("[data-save-edit]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.saveEdit);
        const ta = document.getElementById("editMsgArea");
        const newText = (ta ? ta.value : "").trim();
        if (!newText) return;
        session.messages[idx].content = newText;
        session.messages = session.messages.slice(0, idx + 1);
        editingMsgIdx = -1;
        const attempts = buildAttemptQueue();
        if (!attempts.length) {
          saveState();
          renderChatMessages();
          showToast(t("no_model_alert"));
          return;
        }
        const assistantMsg = { role: "assistant", content: "", model: attempts[0].label, streaming: true };
        session.messages.push(assistantMsg);
        saveState();
        renderChatMessages();
        setStreamingUI(true);
        runAttempt(session, assistantMsg, attempts, 0);
      });
    });
    container.querySelectorAll("[data-copy-idx]").forEach(btn => {
      btn.addEventListener("click", () => {
        const msg = session.messages[Number(btn.dataset.copyIdx)];
        if (msg) copyText(msg.content);
      });
    });
    container.querySelectorAll("[data-code-copy]").forEach(btn => {
      btn.addEventListener("click", () => {
        const pre = btn.closest(".code-head")?.nextElementSibling;
        if (pre) copyText(pre.textContent || "");
      });
    });
  }

  function renderMarkdown(text) {
    if (!text) return "";
    // Extract fenced code blocks first
    const parts = [];
    let last = 0;
    const regex = /```(\w*)\n?([\s\S]*?)```/g;
    let match;
    while ((match = regex.exec(text)) !== null) {
      if (match.index > last) parts.push({ type: "text", val: text.slice(last, match.index) });
      parts.push({ type: "code", lang: match[1] || "code", val: match[2].replace(/\n$/, "") });
      last = regex.lastIndex;
    }
    if (last < text.length) parts.push({ type: "text", val: text.slice(last) });

    return parts.map(p => {
      if (p.type === "code") {
        return `<div class="code-head"><span>${escapeHtml(p.lang)}</span><button type="button" class="msg-copy-btn" data-code-copy="1">${t("copy")}</button></div><pre><code>${escapeHtml(p.val)}</code></pre>`;
      }
      let h = escapeHtml(p.val);
      h = h.replace(/`([^`\n]+)`/g, "<code>$1</code>");
      h = h.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      h = h.replace(/\n/g, "<br/>");
      return h;
    }).join("");
  }

  function setStreamingUI(on) {
    document.getElementById("sendIcon").hidden = on;
    document.getElementById("stopIcon").hidden = !on;
  }

  function buildAttemptQueue() {
    if (state.proxy.enabled) {
      return [{
        mode: "proxy",
        url: `${state.proxy.url.replace(/\/+$/, "")}/v1/chat/completions`,
        apiFormat: "openai",
        apiKey: state.proxy.token || "",
        model: state.routing.defaultModel || "default",
        label: `Proxy (${state.routing.defaultModel || "default"})`,
      }];
    }
    const candidates = [];
    const primary = resolvePrimaryModelRef();
    if (primary) candidates.push(primary);
    for (const fb of (state.routing.fallbacks || [])) {
      if (fb && !candidates.includes(fb)) candidates.push(fb);
    }

    const attempts = [];
    for (const ref of candidates) {
      const parsed = parseModelRef(ref);
      if (!parsed) continue;
      const p = getProvider(parsed.providerId);
      if (!p) continue;
      const cfg = getProviderCfg(p.id);
      const keys = cfg.keys.length ? cfg.keys : (p.local ? [""] : []);
      for (const key of keys) {
        attempts.push({
          mode: "direct",
          provider: p,
          baseUrl: cfg.baseUrl,
          apiFormat: p.apiFormat || "openai",
          apiKey: key,
          model: parsed.model,
          label: `${p.name} · ${parsed.model}`,
        });
      }
    }
    return attempts;
  }

  function sendMessage() {
    if (activeStreamId) {
      cancelActiveStream();
      return;
    }
    const input = document.getElementById("chatInput");
    let text = input.value.trim();
    if (!text && !attachments.length) return;

    let pendingMedia = [];
    if (attachments.length) {
      const textParts = [];
      for (const a of attachments) {
        if (a.kind === "image" || a.kind === "video" || a.kind === "pdf") {
          pendingMedia.push({ kind: a.kind, name: a.name, mime: a.mime, base64: a.base64, dataUrl: a.dataUrl });
        } else {
          textParts.push(`\n\n\`\`\`${a.name}\n${a.content}\n\`\`\``);
        }
      }
      if (textParts.length) {
        text = (text || "Analyze these project files:") + textParts.join("");
      } else if (!text && pendingMedia.length) {
        text = chatMode === "video"
          ? "Analyze this video and describe/edit suggestions:"
          : "Analyze this image in detail:";
      }
      attachments = [];
      renderAttachments();
    }

    const attempts = buildAttemptQueue();
    if (!attempts.length) {
      showToast(t("no_model_alert"));
      switchView("providers");
      return;
    }

    const session = getActiveSession();
    if (session.messages.length === 0) {
      session.name = text.replace(/\s+/g, " ").slice(0, 26);
    }
    const userMsg = { role: "user", content: text };
    if (pendingMedia.length) userMsg.media = pendingMedia;
    session.messages.push(userMsg);
    const assistantMsg = { role: "assistant", content: "", model: attempts[0].label, streaming: true };
    session.messages.push(assistantMsg);
    input.value = "";
    input.style.height = "auto";
    saveState();
    renderChatHeader();
    renderChatMessages();
    setStreamingUI(true);

    runAttempt(session, assistantMsg, attempts, 0);
  }

  function runAttempt(session, assistantMsg, attempts, idx) {
    if (idx >= attempts.length) {
      assistantMsg.streaming = false;
      if (!assistantMsg.content) assistantMsg.content = "Error: All configured providers/keys failed.";
      saveState();
      setStreamingUI(false);
      renderChatMessages();
      return;
    }

    const a = attempts[idx];
    assistantMsg.model = a.label;
    assistantMsg.content = "";

    const rawHistory = session.messages
      .slice(0, -1)
      .filter(m => m.role === "user" || m.role === "assistant");
    const modeHints = {
      chat: "",
      code: "Focus on software architecture, complete working code, and exact file-level edits.",
      image: "You are helping analyze, critique, describe, and craft edits/prompts for the attached images.",
      video: "You are helping analyze the attached video frame by frame, summarize, and suggest edits.",
    };
    const effectiveSystem = [state.routing.systemPrompt || "", modeHints[chatMode] || ""].filter(Boolean).join("\n");
    const history = rawHistory.map(m => ({ role: m.role, content: m.content }));

    let url = "";
    let headers = { "Content-Type": "application/json" };
    let bodyObj = {};

    if (a.mode === "proxy") {
      url = a.url;
      if (a.apiKey) headers["Authorization"] = `Bearer ${a.apiKey}`;
      const oaiMessages = rawHistory.map(m => {
        if (m.role === "user" && Array.isArray(m.media) && m.media.some(x => x.kind === "image")) {
          const parts = [{ type: "text", text: m.content || " " }];
          for (const md of m.media) {
            if (md.kind === "image" && md.dataUrl) {
              parts.push({ type: "image_url", image_url: { url: md.dataUrl } });
            }
          }
          return { role: "user", content: parts };
        }
        return { role: m.role, content: m.content };
      });
      bodyObj = {
        model: a.model,
        messages: [
          ...(effectiveSystem ? [{ role: "system", content: effectiveSystem }] : []),
          ...oaiMessages
        ],
        temperature: Number(state.routing.temperature),
        max_tokens: Number(state.routing.maxTokens),
        stream: true,
      };
    } else if (a.apiFormat === "anthropic") {
      url = `${a.baseUrl.replace(/\/+$/, "")}/messages`;
      headers["x-api-key"] = a.apiKey;
      headers["anthropic-version"] = "2023-06-01";
      const anthMessages = rawHistory.map(m => {
        if (m.role === "user" && Array.isArray(m.media) && m.media.some(x => x.kind === "image")) {
          const parts = [];
          for (const md of m.media) {
            if (md.kind === "image" && md.base64 && md.mime) {
              parts.push({ type: "image", source: { type: "base64", media_type: md.mime, data: md.base64 } });
            }
          }
          parts.push({ type: "text", text: m.content || " " });
          return { role: "user", content: parts };
        }
        return { role: m.role, content: m.content };
      });
      bodyObj = {
        model: a.model,
        system: effectiveSystem || undefined,
<<<<<<< HEAD:app/src/main/assets/www/app.js
        messages: anthMessages,
=======
        messages: history,
>>>>>>> ff4ba287bae383e96e2233f338b1a92f9e72fdfe:app/src/main/assets/www/App.js
        max_tokens: Number(state.routing.maxTokens),
        temperature: Number(state.routing.temperature),
        stream: true,
      };
    } else if (a.apiFormat === "gemini") {
      const cleanBase = a.baseUrl.replace(/\/+$/, "");
      url = `${cleanBase}/models/${encodeURIComponent(a.model)}:streamGenerateContent?alt=sse&key=${encodeURIComponent(a.apiKey)}`;
      bodyObj = {
        contents: rawHistory.map(m => {
          const parts = [{ text: m.content || " " }];
          if (Array.isArray(m.media)) {
            for (const md of m.media) {
              if (md.base64 && md.mime) {
                parts.push({ inlineData: { mimeType: md.mime, data: md.base64 } });
              }
            }
          }
          return { role: m.role === "assistant" ? "model" : "user", parts };
        }),
        systemInstruction: effectiveSystem ? { parts: [{ text: effectiveSystem }] } : undefined,
        generationConfig: {
          temperature: Number(state.routing.temperature),
          maxOutputTokens: Number(state.routing.maxTokens),
        }
      };
    } else {
      url = `${a.baseUrl.replace(/\/+$/, "")}/chat/completions`;
      if (a.apiKey) headers["Authorization"] = `Bearer ${a.apiKey}`;
      const oaiMessages = rawHistory.map(m => {
        if (m.role === "user" && Array.isArray(m.media) && m.media.some(x => x.kind === "image")) {
          const parts = [{ type: "text", text: m.content || " " }];
          for (const md of m.media) {
            if (md.kind === "image" && md.dataUrl) {
              parts.push({ type: "image_url", image_url: { url: md.dataUrl } });
            }
          }
          return { role: "user", content: parts };
        }
        return { role: m.role, content: m.content };
      });
      bodyObj = {
        model: a.model,
        messages: [
          ...(effectiveSystem ? [{ role: "system", content: effectiveSystem }] : []),
          ...oaiMessages
        ],
        temperature: Number(state.routing.temperature),
        max_tokens: Number(state.routing.maxTokens),
        stream: true,
      };
    }

    const updateLiveBubble = () => {
      const wrap = document.getElementById("chatMessages");
      const lastEl = wrap.querySelector(`.msg-bubble.assistant[data-midx="${session.messages.length - 1}"] .msg-content`);
      if (lastEl) {
        lastEl.innerHTML = renderMarkdown(assistantMsg.content);
        bindCopyButtons(lastEl.parentElement, session);
        wrap.scrollTop = wrap.scrollHeight;
      }
    };

    nativeStream(url, headers, JSON.stringify(bodyObj), {
      onLine: (line) => {
        if (!line.startsWith("data:")) return;
        const dataStr = line.slice(5).trim();
        if (!dataStr || dataStr === "[DONE]") return;
        try {
          const json = JSON.parse(dataStr);
          let delta = "";
          if (a.apiFormat === "anthropic") {
            if (json.type === "content_block_delta" && json.delta?.text) delta = json.delta.text;
          } else if (a.apiFormat === "gemini") {
            delta = json.candidates?.[0]?.content?.parts?.[0]?.text || "";
          } else {
            delta = json.choices?.[0]?.delta?.content || json.choices?.[0]?.message?.content || "";
          }
          if (delta) {
            assistantMsg.content += delta;
            updateLiveBubble();
          }
        } catch (_) {}
      },
      onDone: () => {
        activeStreamId = null;
        assistantMsg.streaming = false;
        saveState();
        setStreamingUI(false);
        renderChatMessages();
      },
      onError: (status, errText) => {
        activeStreamId = null;
        if (idx + 1 < attempts.length) {
          runAttempt(session, assistantMsg, attempts, idx + 1);
        } else {
          assistantMsg.streaming = false;
          assistantMsg.content = `⚠️ HTTP ${status}\n\`\`\`json\n${(errText || "").slice(0, 600)}\n\`\`\``;
          saveState();
          setStreamingUI(false);
          renderChatMessages();
        }
      }
    });
  }


  // ===== v2.0.0 MULTIMODAL, ZIP & FOLDER ENGINE =====
  const TEXT_EXTS = /\.(txt|md|json|js|mjs|cjs|ts|tsx|jsx|py|kt|kts|java|xml|html|htm|css|scss|sql|sh|bat|ps1|yml|yaml|toml|ini|env|gradle|properties|c|cpp|h|hpp|cs|go|rs|php|rb|swift|dart|csv|svg|gitignore)$/i;

  function readFileAsText(file, maxChars = 28000) {
    return new Promise((resolve) => {
      const r = new FileReader();
      r.onload = () => resolve(String(r.result || "").slice(0, maxChars));
      r.onerror = () => resolve("");
      r.readAsText(file);
    });
  }

  function readFileAsBase64(file) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => {
        const res = String(r.result || "");
        const comma = res.indexOf(",");
        resolve({
          dataUrl: res,
          base64: comma >= 0 ? res.slice(comma + 1) : res,
        });
      };
      r.onerror = reject;
      r.readAsDataURL(file);
    });
  }

  async function parseZipEntries(file, maxFiles = 25, maxTotalChars = 48000) {
    const buf = await file.arrayBuffer();
    const view = new DataView(buf);
    const bytes = new Uint8Array(buf);
    // Find End of Central Directory signature (0x06054b50)
    let eocd = -1;
    for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65557); i--) {
      if (view.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) return { tree: [], contents: "Invalid ZIP archive." };
    const totalEntries = view.getUint16(eocd + 10, true);
    let cdOffset = view.getUint32(eocd + 16, true);
    const dec = new TextDecoder("utf-8");
    const tree = [];
    const extracted = [];
    let totalChars = 0;

    for (let i = 0; i < totalEntries && cdOffset + 46 <= bytes.length; i++) {
      if (view.getUint32(cdOffset, true) !== 0x02014b50) break;
      const method = view.getUint16(cdOffset + 10, true);
      const compSize = view.getUint32(cdOffset + 20, true);
      const nameLen = view.getUint16(cdOffset + 28, true);
      const extraLen = view.getUint16(cdOffset + 30, true);
      const commentLen = view.getUint16(cdOffset + 32, true);
      const localOffset = view.getUint32(cdOffset + 42, true);
      const name = dec.decode(bytes.subarray(cdOffset + 46, cdOffset + 46 + nameLen));
      cdOffset += 46 + nameLen + extraLen + commentLen;
      if (name.endsWith("/") || name.includes("node_modules/") || name.includes(".git/")) continue;
      tree.push(name);

      if (extracted.length < maxFiles && totalChars < maxTotalChars && TEXT_EXTS.test(name) && compSize < 120000) {
        try {
          const lNameLen = view.getUint16(localOffset + 26, true);
          const lExtraLen = view.getUint16(localOffset + 28, true);
          const dataStart = localOffset + 30 + lNameLen + lExtraLen;
          const compSlice = bytes.subarray(dataStart, dataStart + compSize);
          let text = "";
          if (method === 0) {
            text = dec.decode(compSlice);
          } else if (method === 8 && typeof DecompressionStream !== "undefined") {
            const ds = new DecompressionStream("deflate-raw");
            const writer = ds.writable.getWriter();
            writer.write(compSlice);
            writer.close();
            const outBuf = await new Response(ds.readable).arrayBuffer();
            text = dec.decode(new Uint8Array(outBuf));
          }
          if (text) {
            const clipped = text.slice(0, 6000);
            extracted.push(`\n--- FILE: ${name} ---\n\`\`\`\n${clipped}\n\`\`\``);
            totalChars += clipped.length;
          }
        } catch (_) {}
      }
    }
    const header = `ZIP: ${file.name} (${tree.length} files)\nFiles:\n` + tree.slice(0, 120).join("\n");
    return { tree, contents: header + (extracted.length ? "\n" + extracted.join("\n") : "") };
  }

  async function handlePickedFiles(fileList, sourceType) {
    const files = Array.from(fileList || []);
    if (!files.length) return;

    if (sourceType === "folder") {
      const tree = [];
      const chunks = [];
      let totalChars = 0;
      for (const f of files) {
        const rel = f.webkitRelativePath || f.name;
        if (rel.includes("node_modules/") || rel.includes(".git/")) continue;
        tree.push(rel);
        if (chunks.length < 25 && totalChars < 48000 && TEXT_EXTS.test(f.name) && f.size < 180000) {
          const txt = await readFileAsText(f, 6000);
          chunks.push(`\n--- FILE: ${rel} ---\n\`\`\`\n${txt}\n\`\`\``);
          totalChars += txt.length;
        }
      }
      attachments.push({
        kind: "folder",
        name: `📁 ${tree[0] ? tree[0].split("/")[0] : "Folder"} (${tree.length})`,
        content: `Project Folder (${tree.length} files)\nTree:\n${tree.slice(0, 120).join("\n")}\n${chunks.join("\n")}`,
      });
      renderAttachments();
      showToast(`Loaded folder (${tree.length} files)`);
      return;
    }

    for (const f of files) {
      if (f.type.startsWith("image/")) {
        if (f.size > 12 * 1024 * 1024) { showToast(`Image too large (>12MB): ${f.name}`); continue; }
        const b64 = await readFileAsBase64(f);
        attachments.push({
          kind: "image",
          name: f.name,
          mime: f.type || "image/jpeg",
          base64: b64.base64,
          dataUrl: b64.dataUrl,
        });
      } else if (f.type.startsWith("video/")) {
        if (f.size > 18 * 1024 * 1024) { showToast(`Video too large (>18MB for inline API): ${f.name}`); continue; }
        const b64 = await readFileAsBase64(f);
        attachments.push({
          kind: "video",
          name: f.name,
          mime: f.type || "video/mp4",
          base64: b64.base64,
          dataUrl: b64.dataUrl,
        });
      } else if (/\.zip$/i.test(f.name) || f.type === "application/zip") {
        showToast(`Extracting ${f.name}...`);
        const zip = await parseZipEntries(f);
        attachments.push({
          kind: "zip",
          name: `🗜️ ${f.name} (${zip.tree.length})`,
          content: zip.contents,
        });
      } else if (TEXT_EXTS.test(f.name) || f.type.startsWith("text/") || f.type === "application/json") {
        const txt = await readFileAsText(f, 24000);
        attachments.push({ kind: "text", name: f.name, content: txt });
      } else {
        // Fallback: binary note or PDF inline for Gemini
        if (f.type === "application/pdf" && f.size <= 12 * 1024 * 1024) {
          const b64 = await readFileAsBase64(f);
          attachments.push({
            kind: "pdf",
            name: f.name,
            mime: "application/pdf",
            base64: b64.base64,
            dataUrl: b64.dataUrl,
          });
        } else {
          attachments.push({
            kind: "text",
            name: f.name,
            content: `[Binary file attached: ${f.name}, type=${f.type || "unknown"}, size=${f.size} bytes]`,
          });
        }
      }
    }
    renderAttachments();
  }

  function renderAttachments() {
    const bar = document.getElementById("chatAttachmentBar");
    if (!attachments.length) {
      bar.hidden = true;
      bar.innerHTML = "";
      return;
    }
    bar.hidden = false;
    bar.innerHTML = attachments.map((a, i) => {
      if (a.kind === "image" && a.dataUrl) {
        return `<span class="attach-chip"><img class="attach-thumb" src="${a.dataUrl}" alt="" /> ${escapeHtml(a.name.slice(0,18))} <button type="button" data-rm="${i}">×</button></span>`;
      }
      const ico = a.kind === "video" ? "🎬 " : a.kind === "pdf" ? "📄 " : "";
      return `<span class="attach-chip">${ico}${escapeHtml(a.name.slice(0,26))} <button type="button" data-rm="${i}">×</button></span>`;
    }).join("");
    bar.querySelectorAll("[data-rm]").forEach(b => {
      b.addEventListener("click", () => {
        attachments.splice(Number(b.dataset.rm), 1);
        renderAttachments();
      });
    });
  }

  function openSessionsModal() {
    const list = document.getElementById("sessionsList");
    list.innerHTML = state.sessions.map(s => `
      <div class="session-row ${s.id === state.activeSessionId ? "active" : ""}" data-sid="${s.id}">
        <div>
          <strong>${escapeHtml(s.name)}</strong>
          <div class="tiny-muted">${s.messages.length} msgs</div>
        </div>
        ${state.sessions.length > 1 ? `<button class="sr-del" type="button" data-del-sid="${s.id}">×</button>` : ""}
      </div>
    `).join("");

    list.querySelectorAll(".session-row").forEach(row => {
      row.addEventListener("click", (e) => {
        if (e.target.dataset.delSid) return;
        state.activeSessionId = row.dataset.sid;
        saveState();
        document.getElementById("sessionsModal").hidden = true;
        renderChatHeader();
        renderChatMessages();
      });
    });
    list.querySelectorAll("[data-del-sid]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.delSid;
        state.sessions = state.sessions.filter(s => s.id !== id);
        if (state.activeSessionId === id) state.activeSessionId = state.sessions[0].id;
        saveState();
        openSessionsModal();
        renderChatHeader();
        renderChatMessages();
      });
    });
    document.getElementById("sessionsModal").hidden = false;
  }

  function createNewSession() {
    const s = { id: "s_" + Date.now(), name: `${t("new_session")} ${state.sessions.length + 1}`, messages: [] };
    state.sessions.unshift(s);
    state.activeSessionId = s.id;
    saveState();
    renderChatHeader();
    renderChatMessages();
  }

  // ===== UTILS =====
  function escapeHtml(s) {
    return String(s || "").replace(/[&<>"']/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[c]);
  }
  function escapeAttr(s) { return escapeHtml(s); }

  // ===== BACK BUTTON SUPPORT (Android) =====
  window.__mixHandleBack = () => {
    for (const id of ["providerModal", "customProviderModal", "sessionsModal", "attachModal"]) {
      const m = document.getElementById(id);
      if (!m.hidden) { m.hidden = true; return true; }
    }
    return false;
  };

  // ===== EVENT WIRING =====
  document.getElementById("langToggleBtn").addEventListener("click", () => {
    state.lang = state.lang === "ar" ? "en" : "ar";
    saveState();
    applyLang();
  });

  document.getElementById("modeBadgeBtn").addEventListener("click", () => switchView("server"));

  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  document.getElementById("providerSearch").addEventListener("input", renderProviders);

  document.querySelectorAll("#providerFilters .filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
      document.querySelectorAll("#providerFilters .filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderProviders();
    });
  });

  document.querySelectorAll("#quickFreeProviders [data-quick]").forEach(btn => {
    btn.addEventListener("click", () => openProviderModal(btn.dataset.quick));
  });

  // Provider modal buttons
  document.getElementById("pmClose").addEventListener("click", () => {
    document.getElementById("providerModal").hidden = true;
  });
  document.getElementById("pmGetKeyBtn").addEventListener("click", () => {
    const p = getProvider(editingProviderId);
    if (p && p.credentialUrl) openExternal(p.credentialUrl);
  });
  document.getElementById("pmFetchModelsBtn").addEventListener("click", async () => {
    const baseUrl = document.getElementById("pmBaseUrl").value.trim();
    const firstKey = document.getElementById("pmKeys").value.split("\n").map(s => s.trim()).filter(Boolean)[0] || "";
    setStatusBox("pmStatus", true, "Loading models...");
    const res = await fetchProviderModels(editingProviderId, baseUrl, firstKey);
    if (res.ok) {
      if (!state.providersConfig[editingProviderId]) state.providersConfig[editingProviderId] = {};
      state.providersConfig[editingProviderId].cachedModels = res.models;
      saveState();
      renderModelChips(res.models);
      setStatusBox("pmStatus", true, `OK (${res.latencyMs} ms) — ${res.models.length} models`);
    } else {
      setStatusBox("pmStatus", false, res.error || "Failed to fetch models");
    }
  });
  document.getElementById("pmTestBtn").addEventListener("click", async () => {
    const baseUrl = document.getElementById("pmBaseUrl").value.trim();
    const firstKey = document.getElementById("pmKeys").value.split("\n").map(s => s.trim()).filter(Boolean)[0] || "";
    setStatusBox("pmStatus", true, "Testing...");
    const res = await fetchProviderModels(editingProviderId, baseUrl, firstKey);
    if (res.ok) {
      setStatusBox("pmStatus", true, `Connected ✓ · ${res.latencyMs} ms · ${res.models.length} models`);
    } else {
      setStatusBox("pmStatus", false, `Failed · ${res.error}`);
    }
  });
  document.getElementById("pmSaveBtn").addEventListener("click", () => {
    if (!editingProviderId) return;
    const baseUrl = document.getElementById("pmBaseUrl").value.trim();
    const keys = document.getElementById("pmKeys").value.split("\n").map(s => s.trim()).filter(Boolean);
    const model = document.getElementById("pmModel").value.trim();
    const prev = state.providersConfig[editingProviderId] || {};
    state.providersConfig[editingProviderId] = {
      ...prev,
      baseUrl,
      keys,
      model,
    };
    if (!state.routing.defaultModel && model && (keys.length || getProvider(editingProviderId)?.local)) {
      state.routing.defaultModel = `${editingProviderId}/${model}`;
    }
    const savedPid = editingProviderId;
    saveState();
    document.getElementById("providerModal").hidden = true;
    updateModeBadge();
    renderProviders();
    renderChatHeader();
    showToast(t("saved"));
    if (baseUrl && (keys.length > 0 || getProvider(savedPid)?.local)) {
      fetchProviderModels(savedPid, baseUrl, keys[0] || "").then((res) => {
        if (res.ok && res.models && res.models.length > 0) {
          if (!state.providersConfig[savedPid]) state.providersConfig[savedPid] = {};
          state.providersConfig[savedPid].cachedModels = res.models;
          if (!state.providersConfig[savedPid].model || !res.models.includes(state.providersConfig[savedPid].model)) {
            state.providersConfig[savedPid].model = res.models[0];
          }
          if (!state.routing.defaultModel || state.routing.defaultModel.startsWith(savedPid + "/")) {
            state.routing.defaultModel = `${savedPid}/${state.providersConfig[savedPid].model}`;
          }
          saveState();
          renderModelsView();
          renderChatHeader();
          showToast(`${res.models.length} models loaded`);
        }
      });
    }
  });
  document.getElementById("pmDeleteBtn").addEventListener("click", () => {
    if (!editingProviderId) return;
    state.customProviders = state.customProviders.filter(c => c.id !== editingProviderId);
    delete state.providersConfig[editingProviderId];
    saveState();
    document.getElementById("providerModal").hidden = true;
    updateModeBadge();
    renderProviders();
  });

  // Custom Provider modal
  document.getElementById("addCustomProviderBtn").addEventListener("click", () => {
    document.getElementById("customProviderModal").hidden = false;
  });
  document.getElementById("cpClose").addEventListener("click", () => {
    document.getElementById("customProviderModal").hidden = true;
  });
  document.getElementById("cpSaveBtn").addEventListener("click", () => {
    const name = document.getElementById("cpName").value.trim();
    const baseUrl = document.getElementById("cpBaseUrl").value.trim();
    const apiFormat = document.getElementById("cpFormat").value;
    const key = document.getElementById("cpKey").value.trim();
    const model = document.getElementById("cpModel").value.trim();
    if (!name || !baseUrl) { showToast("Name & Base URL required"); return; }
    const id = "custom_" + Date.now();
    state.customProviders.push({ id, name, baseUrl, apiFormat, defaultModel: model, local: baseUrl.includes("localhost") || baseUrl.includes("192.168.") });
    state.providersConfig[id] = { baseUrl, keys: key ? [key] : [], model, cachedModels: model ? [model] : [] };
    saveState();
    document.getElementById("customProviderModal").hidden = true;
    updateModeBadge();
    renderProviders();
    showToast(t("saved"));
  });

  // Models view events
  document.getElementById("tempInput").addEventListener("input", (e) => {
    document.getElementById("tempVal").textContent = e.target.value;
  });
  document.getElementById("addFallbackBtn").addEventListener("click", () => {
    const refs = getConfiguredModelRefs();
    state.routing.fallbacks.push(refs.length ? refs[0].ref : "");
    saveState();
    renderModelsView();
  });
  document.getElementById("saveModelConfigBtn").addEventListener("click", () => {
    state.routing.defaultModel = document.getElementById("defaultModelSelect").value;
    state.routing.opusModel = document.getElementById("opusModelSelect").value;
    state.routing.sonnetModel = document.getElementById("sonnetModelSelect").value;
    state.routing.haikuModel = document.getElementById("haikuModelSelect").value;
    state.routing.systemPrompt = document.getElementById("systemPromptInput").value;
    state.routing.temperature = Number(document.getElementById("tempInput").value);
    state.routing.maxTokens = Number(document.getElementById("maxTokensInput").value) || 4096;
    saveState();
    renderChatHeader();
    showToast(t("saved"));
  });

  // Chat events
  document.getElementById("sendBtn").addEventListener("click", sendMessage);
  document.getElementById("chatInput").addEventListener("input", function() {
    this.style.height = "auto";
    this.style.height = Math.min(this.scrollHeight, 110) + "px";
  });
  document.getElementById("chatInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });
  document.getElementById("newSessionBtn").addEventListener("click", createNewSession);
  document.getElementById("openSessionsBtn").addEventListener("click", openSessionsModal);
  document.getElementById("smClose").addEventListener("click", () => {
    document.getElementById("sessionsModal").hidden = true;
  });
  document.getElementById("smNewBtn").addEventListener("click", () => {
    document.getElementById("sessionsModal").hidden = true;
    createNewSession();
  });
  document.getElementById("chatModelPill").addEventListener("click", () => switchView("models"));
  document.getElementById("attachBtn").addEventListener("click", () => {
    document.getElementById("attachModal").hidden = false;
  });
  document.getElementById("amClose").addEventListener("click", () => {
    document.getElementById("attachModal").hidden = true;
  });
  const closeAm = () => { document.getElementById("attachModal").hidden = true; };
  document.getElementById("pickImageBtn").addEventListener("click", () => { closeAm(); document.getElementById("fileAttachImage").click(); });
  document.getElementById("pickVideoBtn").addEventListener("click", () => { closeAm(); document.getElementById("fileAttachVideo").click(); });
  document.getElementById("pickZipBtn").addEventListener("click", () => { closeAm(); document.getElementById("fileAttachZip").click(); });
  document.getElementById("pickFolderBtn").addEventListener("click", () => { closeAm(); document.getElementById("fileAttachFolder").click(); });
  document.getElementById("pickAnyBtn").addEventListener("click", () => { closeAm(); document.getElementById("fileAttachAny").click(); });

  ["fileAttachImage", "fileAttachVideo", "fileAttachZip", "fileAttachAny"].forEach(id => {
    document.getElementById(id).addEventListener("change", (e) => {
      handlePickedFiles(e.target.files, "files");
      e.target.value = "";
    });
  });
  document.getElementById("fileAttachFolder").addEventListener("change", (e) => {
    handlePickedFiles(e.target.files, "folder");
    e.target.value = "";
  });

  document.querySelectorAll("#chatModesBar .mode-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      chatMode = btn.dataset.mode;
      document.querySelectorAll("#chatModesBar .mode-tab").forEach(b => b.classList.toggle("active", b === btn));
      if (chatMode === "image") document.getElementById("fileAttachImage").click();
      else if (chatMode === "video") document.getElementById("fileAttachVideo").click();
      else if (chatMode === "code") document.getElementById("attachModal").hidden = false;
    });
  });

  // Server view events
  document.getElementById("saveProxyBtn").addEventListener("click", () => {
    state.proxy.enabled = document.getElementById("useProxyToggle").checked;
    state.proxy.url = document.getElementById("proxyUrlInput").value.trim();
    state.proxy.token = document.getElementById("proxyTokenInput").value.trim();
    saveState();
    updateModeBadge();
    renderChatHeader();
    showToast(t("saved"));
  });
  document.getElementById("useProxyToggle").addEventListener("change", (e) => {
    state.proxy.enabled = e.target.checked;
    saveState();
    updateModeBadge();
    renderChatHeader();
  });
  document.getElementById("testProxyBtn").addEventListener("click", async () => {
    const base = document.getElementById("proxyUrlInput").value.trim().replace(/\/+$/, "");
    const token = document.getElementById("proxyTokenInput").value.trim();
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    setStatusBox("proxyStatusBox", true, "Testing...");
    const res = await nativeHttp("GET", `${base}/health`, headers);
    if (res.ok) {
      setStatusBox("proxyStatusBox", true, `Server Online ✓ · ${res.latencyMs} ms`);
    } else {
      const res2 = await nativeHttp("GET", `${base}/v1/models`, headers);
      if (res2.ok) setStatusBox("proxyStatusBox", true, `Server Online (/v1/models) ✓ · ${res2.latencyMs} ms`);
      else setStatusBox("proxyStatusBox", false, `Unreachable · HTTP ${res.status || res2.status} ${res.error || ""}`);
    }
  });
  document.getElementById("openAdminBrowserBtn").addEventListener("click", () => {
    const base = document.getElementById("proxyUrlInput").value.trim().replace(/\/+$/, "");
    if (base) openExternal(`${base}/admin`);
  });

  // Settings events
  document.getElementById("devCreditLink").addEventListener("click", (e) => {
    e.preventDefault();
    openExternal(e.currentTarget.href);
  });
  document.getElementById("exportBackupBtn").addEventListener("click", () => {
    const data = JSON.stringify(state, null, 2);
    if (BRIDGE && BRIDGE.shareText) {
      BRIDGE.shareText("Mix Free Code Backup", data);
    } else {
      const blob = new Blob([data], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "mix-free-code-backup.json";
      a.click();
    }
  });
  document.getElementById("importBackupBtn").addEventListener("click", () => {
    document.getElementById("importFileInput").click();
  });
  document.getElementById("importFileInput").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed && typeof parsed === "object") {
          state = { ...defaultState(), ...parsed };
          saveState();
          applyLang();
          showToast(t("saved"));
        }
      } catch (_) {
        showToast("Invalid JSON");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });
  document.getElementById("clearDataBtn").addEventListener("click", () => {
    if (!confirm(state.lang === "ar" ? "مسح كل المفاتيح والجلسات؟" : "Clear all API keys and sessions?")) return;
    state = defaultState();
    state.activeSessionId = state.sessions[0].id;
    saveState();
    applyLang();
    showToast(t("saved"));
  });

  // Close modal on backdrop tap
  document.querySelectorAll(".modal-backdrop").forEach(m => {
    m.addEventListener("click", (e) => {
      if (e.target === m) m.hidden = true;
    });
  });

  // Init
<<<<<<< HEAD:app/src/main/assets/www/app.js
  try { applyLang(); } catch (e) { console.error(e); showToast('Init error: ' + (e.message || e)); }
})();
=======
  applyLang();
})();
>>>>>>> ff4ba287bae383e96e2233f338b1a92f9e72fdfe:app/src/main/assets/www/App.js
