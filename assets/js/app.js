/* Akshaj — Portfolio interactions
   No dependencies. Theme switch, navigation, copy buttons, forms, and Discord card. */
(function () {
  "use strict";

  var config = Object.assign({
    name: "Akshaj",
    discordUsername: "ItzAz12_",
    discordUserId: "",
    email: "itzakshaj12@gmail.com",
    github: "https://github.com/ItzMz12",
    meetingUrl: "mailto:itzakshaj12@gmail.com?subject=Meeting%20Request"
  }, window.PORTFOLIO_CONFIG || {});

  var root = document.documentElement;
  function $(selector, context) { return (context || document).querySelector(selector); }
  function $$(selector, context) { return Array.prototype.slice.call((context || document).querySelectorAll(selector)); }

  var liveRegion = $("#live-region");
  function announce(message) {
    if (!liveRegion) return;
    liveRegion.textContent = "";
    window.setTimeout(function () { liveRegion.textContent = message; }, 30);
  }

  /* ------------------------------------------------------------------
     Themes
     ------------------------------------------------------------------ */
  var THEMES = [
    { id: "professional", name: "Professional", swatches: ["#070b14", "#111a2c", "#5b9dff"] },
    { id: "midnight", name: "Midnight", swatches: ["#03050b", "#10172c", "#8b9cff"] },
    { id: "aurora", name: "Aurora", swatches: ["#03100d", "#0c2620", "#3ee6a8"] },
    { id: "ocean", name: "Ocean", swatches: ["#04111f", "#0b2842", "#38bdf8"] },
    { id: "ember", name: "Ember", swatches: ["#110b09", "#271914", "#ff8a4c"] },
    { id: "violet", name: "Violet", swatches: ["#0d0719", "#21163b", "#b794ff"] },
    { id: "crimson", name: "Crimson", swatches: ["#100709", "#271218", "#fb7185"] },
    { id: "slate", name: "Slate", swatches: ["#f4f7fb", "#ffffff", "#2563eb"] },
    { id: "paper", name: "Paper", swatches: ["#f6f1e8", "#fffdf8", "#b45309"] },
    { id: "terminal", name: "Terminal", swatches: ["#030705", "#0b1911", "#4ade80"] }
  ];

  var THEME_COLORS = {
    professional: "#070b14", midnight: "#03050b", aurora: "#03100d", ocean: "#04111f",
    ember: "#110b09", violet: "#0d0719", crimson: "#100709",
    slate: "#f4f7fb", paper: "#f6f1e8", terminal: "#030705"
  };

  var themeToggle = $("#theme-toggle");
  var themePanel = $("#theme-panel");
  var themeOptions = $("#theme-options");
  var metaTheme = $("#meta-theme-color");

  function isValidTheme(id) {
    return THEMES.some(function (theme) { return theme.id === id; });
  }

  function currentTheme() {
    var active = root.getAttribute("data-theme");
    return isValidTheme(active) ? active : "professional";
  }

  function renderThemeOptions() {
    themeOptions.innerHTML = THEMES.map(function (theme) {
      return '<button class="theme-option" type="button" role="radio" aria-checked="false" data-theme-id="' + theme.id + '" tabindex="-1">' +
        '<span class="theme-swatch" aria-hidden="true">' + theme.swatches.map(function (color) {
          return '<i style="background:' + color + '"></i>';
        }).join("") + '</span>' +
        '<span class="theme-option-name">' + theme.name + '</span>' +
        '<svg class="icon theme-check" aria-hidden="true"><use href="#i-check"/></svg>' +
        '</button>';
    }).join("");
  }

  function syncThemeUI() {
    var activeId = currentTheme();
    var activeTheme = THEMES.filter(function (theme) { return theme.id === activeId; })[0] || THEMES[0];
    $$(".theme-option", themeOptions).forEach(function (button) {
      var isActive = button.getAttribute("data-theme-id") === activeId;
      button.setAttribute("aria-checked", isActive ? "true" : "false");
      button.tabIndex = isActive ? 0 : -1;
    });
    if (metaTheme) metaTheme.setAttribute("content", THEME_COLORS[activeId] || THEME_COLORS.professional);
    themeToggle.setAttribute("aria-label", "Change color theme. Current theme: " + activeTheme.name);
    themeToggle.setAttribute("title", "Theme: " + activeTheme.name);
  }

  function applyTheme(id, persist) {
    if (!isValidTheme(id)) return;
    root.setAttribute("data-theme", id);
    if (persist !== false) {
      try { localStorage.setItem("akshaj-theme", id); } catch (error) {}
    }
    syncThemeUI();
  }

  renderThemeOptions();
  syncThemeUI();

  themeOptions.addEventListener("click", function (event) {
    var button = event.target.closest(".theme-option");
    if (!button) return;
    applyTheme(button.getAttribute("data-theme-id"));
    button.focus();
  });

  themeOptions.addEventListener("keydown", function (event) {
    var keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"];
    if (keys.indexOf(event.key) === -1) return;
    event.preventDefault();
    var items = $$(".theme-option", themeOptions);
    var index = items.indexOf(document.activeElement);
    if (index < 0) index = 0;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") index = (index + 1) % items.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") index = (index - 1 + items.length) % items.length;
    else if (event.key === "Home") index = 0;
    else index = items.length - 1;
    items[index].focus();
    applyTheme(items[index].getAttribute("data-theme-id"));
  });

  function openThemePanel() {
    closeNav();
    themePanel.hidden = false;
    themeToggle.setAttribute("aria-expanded", "true");
    var active = $('.theme-option[aria-checked="true"]', themeOptions);
    if (active) active.focus();
  }

  function closeThemePanel(returnFocus) {
    if (themePanel.hidden) return;
    themePanel.hidden = true;
    themeToggle.setAttribute("aria-expanded", "false");
    if (returnFocus) themeToggle.focus();
  }

  themeToggle.addEventListener("click", function (event) {
    event.stopPropagation();
    if (themePanel.hidden) openThemePanel();
    else closeThemePanel(false);
  });

  $("#theme-close").addEventListener("click", function () { closeThemePanel(true); });

  document.addEventListener("click", function (event) {
    if (!themePanel.hidden && !event.target.closest(".theme-picker")) closeThemePanel(false);
  });

  /* ------------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------------ */
  var header = $("#site-header");
  var nav = $("#primary-nav");
  var navToggle = $("#nav-toggle");

  function closeNav() {
    if (!root.classList.contains("nav-open")) return;
    root.classList.remove("nav-open");
    document.body.classList.remove("menu-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  }

  function toggleNav() {
    var willOpen = !root.classList.contains("nav-open");
    if (willOpen) {
      closeThemePanel(false);
      root.classList.add("nav-open");
      document.body.classList.add("menu-open");
    } else {
      closeNav();
    }
    navToggle.setAttribute("aria-expanded", willOpen ? "true" : "false");
    navToggle.setAttribute("aria-label", willOpen ? "Close menu" : "Open menu");
  }

  navToggle.addEventListener("click", toggleNav);

  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) closeNav();
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 980) closeNav();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    if (!themePanel.hidden) {
      closeThemePanel(true);
    } else if (root.classList.contains("nav-open")) {
      closeNav();
      navToggle.focus();
    }
  });

  /* ------------------------------------------------------------------
     Header state + scrollspy
     ------------------------------------------------------------------ */
  var spySections = [];
  $$('.primary-nav a[href^="#"]:not(.btn)').forEach(function (link) {
    var id = link.getAttribute("href").slice(1);
    var section = document.getElementById(id);
    if (section && spySections.indexOf(section) === -1) spySections.push(section);
  });

  function updatePageState() {
    header.classList.toggle("is-scrolled", window.scrollY > 10);

    var headerHeight = parseInt(window.getComputedStyle(root).getPropertyValue("--header-h"), 10) || 76;
    var marker = window.scrollY + headerHeight + 90;
    var currentId = "";
    spySections.forEach(function (section) {
      if (section.offsetTop <= marker) currentId = section.id;
    });
    var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom && spySections.length) currentId = spySections[spySections.length - 1].id;

    $$('.primary-nav a[href^="#"]:not(.btn)').forEach(function (link) {
      if (link.getAttribute("href") === "#" + currentId) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  var scrollTicking = false;
  window.addEventListener("scroll", function () {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(function () {
      updatePageState();
      scrollTicking = false;
    });
  }, { passive: true });
  updatePageState();

  /* ------------------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------------------ */
  var revealItems = $$(".reveal");
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });

    revealItems.forEach(function (item) { revealObserver.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add("is-visible"); });
  }

  /* ------------------------------------------------------------------
     Copy buttons
     ------------------------------------------------------------------ */
  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (error) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () {
        return fallbackCopy(text);
      });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  document.addEventListener("click", function (event) {
    var button = event.target.closest(".copy-btn");
    if (!button) return;
    var text = button.getAttribute("data-copy");
    if (!text) return;

    var label = $(".copy-label", button);
    if (button.getAttribute("data-original-label") === null) {
      button.setAttribute("data-original-label", label ? label.textContent : "");
    }
    var originalLabel = button.getAttribute("data-original-label");
    var use = button.querySelector("use");
    var originalIcon = use ? use.getAttribute("href") : null;
    if (button._copyTimer) window.clearTimeout(button._copyTimer);

    copyText(text).then(function (ok) {
      if (!ok) {
        announce("Could not copy. Please copy it manually.");
        return;
      }
      button.classList.add("is-copied");
      if (label && originalLabel) {
        if (/discord|handle/i.test(originalLabel)) label.textContent = "Handle copied";
        else if (/email/i.test(originalLabel)) label.textContent = "Email copied";
        else label.textContent = "Copied";
      }
      if (use && originalIcon) use.setAttribute("href", "#i-check");
      announce("Copied to clipboard: " + text);

      button._copyTimer = window.setTimeout(function () {
        button.classList.remove("is-copied");
        if (label && originalLabel !== null) label.textContent = originalLabel;
        if (use && originalIcon) use.setAttribute("href", originalIcon);
      }, 1900);
    });
  });

  /* ------------------------------------------------------------------
     Capability filters
     ------------------------------------------------------------------ */
  var filterButtons = $$(".filter-btn");
  var skillCards = $$(".skill-card");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var filter = button.getAttribute("data-filter");
      filterButtons.forEach(function (item) {
        var isActive = item === button;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-pressed", isActive ? "true" : "false");
      });
      skillCards.forEach(function (card) {
        var show = filter === "all" || card.getAttribute("data-category") === filter;
        card.hidden = !show;
      });
      announce("Showing " + (filter === "all" ? "all capabilities" : filter + " capabilities") + ".");
    });
  });

  /* ------------------------------------------------------------------
     Contact form: builds an email, never claims to send it
     ------------------------------------------------------------------ */
  var contactForm = $("#contact-form");
  var contactHint = $("#contact-form-hint");
  var contactHintDefault = contactHint ? contactHint.textContent : "";

  if (contactForm) {
    contactForm.addEventListener("input", function () {
      if (!contactHint) return;
      contactHint.classList.remove("is-success", "is-error");
      contactHint.textContent = contactHintDefault;
    });

    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      var data = new FormData(contactForm);
      var name = String(data.get("name") || "").trim();
      var email = String(data.get("email") || "").trim();
      var topic = String(data.get("topic") || "").trim();
      var message = String(data.get("message") || "").trim();

      var subject = "Project inquiry: " + topic + " — " + name;
      var body = "Hi Akshaj,\n\n" + message + "\n\n— " + name + "\n" + email + "\n";
      var mailto = "mailto:" + config.email +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      window.location.href = mailto;

      if (contactHint) {
        contactHint.classList.remove("is-error");
        contactHint.classList.add("is-success");
        contactHint.textContent = "Your email app should open with this message ready to send. If it does not open, email " + config.email + " directly.";
      }
      announce("Your email app should open with the message ready to send.");
    });
  }

  /* ------------------------------------------------------------------
     SkyLight early access dialog
     ------------------------------------------------------------------ */
  var eaDialog = $("#early-access-dialog");
  var eaFormWrap = $("#ea-form-wrap");
  var eaForm = $("#early-access-form");
  var eaSuccess = $("#ea-success");
  var eaClose = $("#ea-close");
  var eaDone = $("#ea-done");

  function openEarlyAccess() {
    closeNav();
    closeThemePanel(false);
    if (eaSuccess) eaSuccess.hidden = true;
    if (eaFormWrap) eaFormWrap.hidden = false;
    if (typeof eaDialog.showModal === "function") {
      if (!eaDialog.open) eaDialog.showModal();
    } else {
      eaDialog.setAttribute("open", "");
    }
    var firstInput = $("#ea-discord");
    window.setTimeout(function () { if (firstInput) firstInput.focus(); }, 40);
  }

  function closeEarlyAccess() {
    if (typeof eaDialog.close === "function" && eaDialog.open) eaDialog.close();
    else eaDialog.removeAttribute("open");
  }

  $$("[data-open-early-access]").forEach(function (button) {
    button.addEventListener("click", openEarlyAccess);
  });
  if (eaClose) eaClose.addEventListener("click", closeEarlyAccess);
  if (eaDone) eaDone.addEventListener("click", closeEarlyAccess);

  if (eaDialog) {
    eaDialog.addEventListener("click", function (event) {
      if (event.target === eaDialog) closeEarlyAccess();
    });
  }

  if (eaForm) {
    eaForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!eaForm.checkValidity()) {
        eaForm.reportValidity();
        return;
      }

      var data = new FormData(eaForm);
      var discord = String(data.get("discord") || "").trim().replace(/^@/, "");
      var interest = String(data.get("interest") || "").trim();
      var note = String(data.get("note") || "").trim();

      var subject = "SkyLight Early Access Request — @" + discord;
      var lines = [
        "Hi Akshaj,",
        "",
        "I'd like to join the SkyLight early access list.",
        "",
        "Discord username: " + discord
      ];
      if (interest) lines.push("Most interested in: " + interest);
      if (note) lines.push("Note: " + note);
      lines.push("", "Thanks!");

      window.location.href = "mailto:" + config.email +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(lines.join("\n"));

      if (eaFormWrap) eaFormWrap.hidden = true;
      if (eaSuccess) eaSuccess.hidden = false;
      if (eaDone) eaDone.focus();
      announce("Your email app should open with your early access request ready to send.");
    });
  }

  /* ------------------------------------------------------------------
     Discord card
     Live presence needs a numeric Discord user ID in config.js.
     Without one, the card shows the handle and copy button.
     ------------------------------------------------------------------ */
  var widget = $("#discord-widget");
  var discordAvatar = $("#discord-avatar");
  var discordStatusDot = $("#discord-status-dot");
  var discordName = $("#discord-display-name");
  var discordHandle = $("#discord-handle");
  var discordStatusLabel = $("#discord-status-label");
  var discordStatusText = $("#discord-status-text");
  var discordActivity = $("#discord-activity");
  var discordActivityImage = $("#discord-activity-image");
  var discordActivityLabel = $("#discord-activity-label");
  var discordActivityName = $("#discord-activity-name");
  var discordActivityDetail = $("#discord-activity-detail");
  var discordProfileLink = $("#discord-profile-link");

  var STATUS_INFO = {
    online: { label: "Online", dot: "is-online", text: "Online now — send a message on Discord." },
    idle: { label: "Idle", dot: "is-idle", text: "Idle right now — I may take a little longer to reply." },
    dnd: { label: "Do not disturb", dot: "is-dnd", text: "Busy right now — send a message and I'll reply when I'm free." },
    offline: { label: "Offline", dot: "is-offline", text: "Offline right now — send a message and I'll reply when I'm back." }
  };

  var ACTIVITY_LABELS = { 0: "Playing", 1: "Streaming", 2: "Listening to", 3: "Watching", 5: "Competing in" };

  function setMonogramAvatar(name) {
    var letter = String(name || config.name || "A").trim().charAt(0).toUpperCase() || "A";
    discordAvatar.textContent = letter;
  }

  function renderDiscordFallback() {
    widget.setAttribute("data-state", "fallback");
    discordName.textContent = config.name || "Akshaj";
    discordHandle.textContent = "@" + (config.discordUsername || "ItzAz12_");
    discordStatusLabel.textContent = "Direct contact";
    discordStatusDot.className = "discord-status-dot is-contact";
    discordStatusText.textContent = "Send a message on Discord — I usually reply within a day. Copy the handle below and add me.";
    discordActivity.hidden = true;
    discordProfileLink.hidden = true;
    discordProfileLink.setAttribute("href", "https://discord.com/");
    setMonogramAvatar(config.name);
  }

  function avatarUrl(user) {
    if (user.avatar) {
      var extension = String(user.avatar).indexOf("a_") === 0 ? "gif" : "png";
      return "https://cdn.discordapp.com/avatars/" + user.id + "/" + user.avatar + "." + extension + "?size=160";
    }
    var index = 0;
    try { index = Number((BigInt(user.id) >> 22n) % 6n); } catch (error) { index = 0; }
    return "https://cdn.discordapp.com/embed/avatars/" + index + ".png";
  }

  function activityImageUrl(activity, payload) {
    var image = activity.assets && activity.assets.large_image;
    if (!image && activity.type === 2 && payload.spotify && payload.spotify.album_art_url) {
      image = payload.spotify.album_art_url;
    }
    if (!image) return "";
    if (/^https?:\/\//i.test(image)) return image;
    if (image.indexOf("spotify:") === 0) return "https://i.scdn.co/image/" + image.slice(8);
    if (image.indexOf("mp:") === 0) return "";
    if (activity.application_id) {
      return "https://cdn.discordapp.com/app-assets/" + activity.application_id + "/" + image + ".png";
    }
    return "";
  }

  function renderDiscord(payload) {
    if (!payload || !payload.discord_user || !payload.discord_user.id) return;

    var user = payload.discord_user;
    var statusKey = STATUS_INFO[payload.discord_status] ? payload.discord_status : "offline";
    var statusInfo = STATUS_INFO[statusKey];
    var displayName = user.global_name || user.display_name || user.username || config.name || "Akshaj";
    var username = user.username || config.discordUsername || "itzaz12_";
    var activities = Array.isArray(payload.activities) ? payload.activities : [];
    var customStatus = activities.filter(function (activity) { return activity && activity.type === 4; })[0];
    var activity = activities.filter(function (item) { return item && item.type !== 4 && item.name; })[0];

    widget.setAttribute("data-state", "live");
    discordName.textContent = displayName;
    discordHandle.textContent = "@" + username;
    discordStatusDot.className = "discord-status-dot " + statusInfo.dot;
    discordStatusLabel.textContent = statusInfo.label;

    var statusLine = statusInfo.text;
    if (customStatus) {
      var customText = customStatus.state || "";
      if (!customText && customStatus.emoji && customStatus.emoji.name) customText = customStatus.emoji.name;
      if (customText) statusLine = customText + " · " + statusInfo.label;
    }
    discordStatusText.textContent = statusLine;

    // Avatar with graceful fallback if the CDN image does not load.
    discordAvatar.textContent = "";
    var image = document.createElement("img");
    image.src = avatarUrl(user);
    image.alt = "";
    image.width = 88;
    image.height = 88;
    image.loading = "lazy";
    image.addEventListener("error", function () { setMonogramAvatar(displayName); });
    discordAvatar.appendChild(image);

    discordProfileLink.href = "https://discord.com/users/" + encodeURIComponent(user.id);
    discordProfileLink.hidden = false;

    if (activity) {
      var label = ACTIVITY_LABELS[activity.type] || "Activity";
      var detailParts = [activity.details, activity.state].filter(Boolean);
      if (!detailParts.length && activity.type === 2 && payload.spotify) {
        detailParts = [payload.spotify.artist, payload.spotify.song].filter(Boolean);
      }
      var cover = activityImageUrl(activity, payload);

      discordActivityLabel.textContent = label;
      discordActivityName.textContent = activity.name;
      discordActivityDetail.textContent = detailParts.join(" · ");
      discordActivityDetail.hidden = detailParts.length === 0;

      if (cover) {
        discordActivityImage.hidden = false;
        discordActivityImage.onerror = function () { discordActivityImage.hidden = true; };
        discordActivityImage.src = cover;
      } else {
        discordActivityImage.hidden = true;
        discordActivityImage.removeAttribute("src");
      }
      discordActivity.hidden = false;
    } else {
      discordActivity.hidden = true;
    }
  }

  function connectDiscord(userId) {
    var socket = null;
    var heartbeatTimer = null;
    var reconnectTimer = null;
    var stopped = false;

    function send(opcode, data) {
      if (socket && socket.readyState === 1) {
        socket.send(JSON.stringify({ op: opcode, d: data }));
      }
    }

    function loadSnapshot() {
      fetch("https://api.lanyard.rest/v1/users/" + encodeURIComponent(userId), { cache: "no-store" })
        .then(function (response) {
          return response.json().then(function (json) {
            if (response.ok && json && json.success && json.data) {
              renderDiscord(json.data);
            } else if (widget.getAttribute("data-state") !== "live") {
              renderDiscordFallback();
            }
          });
        })
        .catch(function () {
          if (widget.getAttribute("data-state") !== "live") renderDiscordFallback();
        });
    }

    function openSocket() {
      if (stopped) return;
      try {
        socket = new WebSocket("wss://api.lanyard.rest/socket");
      } catch (error) {
        return;
      }

      socket.onmessage = function (event) {
        var message;
        try { message = JSON.parse(event.data); } catch (error) { return; }

        if (message.op === 1) {
          if (heartbeatTimer) window.clearInterval(heartbeatTimer);
          send(2, { subscribe_to_id: userId });
          var interval = (message.d && message.d.heartbeat_interval) || 30000;
          heartbeatTimer = window.setInterval(function () { send(1, null); }, interval);
        } else if (message.t === "INIT_STATE" || message.t === "PRESENCE_UPDATE") {
          if (message.d && message.d.discord_user) renderDiscord(message.d);
        }
      };

      socket.onclose = function () {
        if (heartbeatTimer) window.clearInterval(heartbeatTimer);
        heartbeatTimer = null;
        if (!stopped) reconnectTimer = window.setTimeout(openSocket, 15000);
      };

      socket.onerror = function () {
        try { socket.close(); } catch (error) {}
      };
    }

    loadSnapshot();
    openSocket();

    window.addEventListener("beforeunload", function () {
      stopped = true;
      if (reconnectTimer) window.clearTimeout(reconnectTimer);
      if (heartbeatTimer) window.clearInterval(heartbeatTimer);
      if (socket) {
        try { socket.close(); } catch (error) {}
      }
    });
  }

  if (widget) {
    renderDiscordFallback();
    var discordUserId = String(config.discordUserId || "").trim();
    if (/^\d{17,20}$/.test(discordUserId)) connectDiscord(discordUserId);
  }

  /* ------------------------------------------------------------------
     Footer year
     ------------------------------------------------------------------ */
  var year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
