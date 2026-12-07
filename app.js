(function () {
  "use strict";

  var cfg = window.POPROOM_CONFIG || {};
  var UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"];

  function getNested(obj, path) {
    return path.split(".").reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : undefined;
    }, obj);
  }

  function captureUtmParams() {
    var params = new URLSearchParams(window.location.search);
    var found = {};
    var hasAny = false;
    UTM_KEYS.forEach(function (key) {
      var val = params.get(key);
      if (val) {
        found[key] = val.slice(0, 120);
        hasAny = true;
      }
    });
    if (hasAny) {
      try {
        sessionStorage.setItem("poproom_utm", JSON.stringify(found));
      } catch (e) {}
      return found;
    }
    try {
      var stored = sessionStorage.getItem("poproom_utm");
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return {};
  }

  function initAnalytics() {
    var tracking = cfg.tracking || {};
    var pixelId = (tracking.metaPixelId || "").trim();
    if (/^\d{8,20}$/.test(pixelId) && !window.fbq) {
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
      n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(
        window, document, "script", "https://connect.facebook.net/en_US/fbevents.js"
      );
      window.fbq("init", pixelId);
      window.fbq("track", "PageView");
    }

    var ga4Id = (tracking.ga4MeasurementId || "").trim();
    if (/^G-[A-Z0-9]{6,20}$/i.test(ga4Id) && !window.gtag) {
      var s = document.createElement("script");
      s.async = true;
      s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(ga4Id);
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
      window.gtag("js", new Date());
      window.gtag("config", ga4Id);
    }
  }

  function trackConversion(channel, label, utm) {
    var campaign = (utm && (utm.utm_campaign || utm.utm_source)) || "organic";
    if (typeof window.fbq === "function") {
      window.fbq("track", "Contact", {
        content_name: label || channel,
        content_category: channel,
        campaign: campaign
      });
    }
    if (typeof window.gtag === "function") {
      var ev = channel === "maps" ? "view_location" : "generate_lead";
      window.gtag("event", ev, {
        method: channel,
        link_label: label || channel,
        campaign_name: campaign
      });
    }
  }

  function applyConfig() {
    document.querySelectorAll("[data-config-text]").forEach(function (el) {
      var val = getNested(cfg, el.getAttribute("data-config-text"));
      if (val !== undefined && val !== "") {
        el.textContent = val;
      }
    });

    document.querySelectorAll("[data-config-href]").forEach(function (el) {
      var key = el.getAttribute("data-config-href");
      var val = getNested(cfg, key);
      if (val !== undefined && val !== "") {
        el.setAttribute("href", val);
      }
    });

    // Update JSON-LD NailSalon node if websiteUrl / social links are configured
    var ldEl = document.getElementById("salon-jsonld");
    if (ldEl) {
      try {
        var parsed = JSON.parse(ldEl.textContent);
        var target = parsed;
        if (Array.isArray(parsed["@graph"])) {
          target = parsed["@graph"].find(function (node) {
            return node && node["@type"] === "NailSalon";
          }) || parsed["@graph"][0];
        }
        if (target) {
          if (cfg.phoneHref) target.telephone = "+66629832615";
          if (cfg.openingHoursSchema) target.openingHours = cfg.openingHoursSchema;
          if (cfg.googleMapsUrl) target.hasMap = cfg.googleMapsUrl;
          var sameAs = [cfg.facebookUrl, cfg.instagramUrl, cfg.lemon8Url, cfg.tiktokUrl, cfg.googleMapsUrl].filter(function (u) {
            return u && u.indexOf("{") === -1;
          });
          if (sameAs.length) target.sameAs = sameAs;
        }
        ldEl.textContent = JSON.stringify(parsed, null, 2);
      } catch (err) {
        // Keep static JSON-LD intact if parsing fails
      }
    }
  }

  function updateMessengerPrefills(lang, utm) {
    var tracking = cfg.tracking || {};
    var baseMsg = lang === "th"
      ? (tracking.messengerPrefillTh || "สวัสดีค่ะ สนใจจองคิวทำเล็บ POP ROOM Studio ค่ะ")
      : (tracking.messengerPrefillEn || "Hi POP ROOM Studio! I'd like to book a nail appointment.");
    var refTag = utm && (utm.utm_content || utm.utm_campaign);

    document.querySelectorAll('a[href*="m.me/"]').forEach(function (el) {
      var rawHref = (cfg.messengerUrl || el.getAttribute("href").split("?")[0]);
      var custom = el.getAttribute("data-messenger-text");
      var msg = custom || baseMsg;
      if (refTag && msg.indexOf(refTag) === -1) {
        msg += " [Ref: " + refTag + "]";
      }
      el.setAttribute("href", rawHref + "?text=" + encodeURIComponent(msg));
    });
  }

  function bindConversionClicks(utm) {
    document.addEventListener("click", function (ev) {
      var anchor = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
      if (!anchor) return;
      var href = anchor.getAttribute("href") || "";
      var label = (anchor.getAttribute("data-track-label") || anchor.textContent || "").trim().slice(0, 80);
      if (href.indexOf("m.me/") !== -1) {
        trackConversion("messenger", label, utm);
      } else if (href.indexOf("tel:") === 0) {
        trackConversion("phone", label, utm);
      } else if (href.indexOf("instagram.com/") !== -1) {
        trackConversion("instagram", label, utm);
      } else if (href.indexOf("tiktok.com/") !== -1) {
        trackConversion("tiktok", label, utm);
      } else if (href.indexOf("facebook.com/") !== -1) {
        trackConversion("facebook", label, utm);
      } else if (href.indexOf("maps.app.goo.gl") !== -1 || href.indexOf("google.com/maps") !== -1) {
        trackConversion("maps", label, utm);
      }
    });
  }

  function detectInitialLang() {
    var fixed = document.documentElement.getAttribute("data-fixed-lang");
    if (fixed === "th" || fixed === "en") return fixed;
    var params = new URLSearchParams(window.location.search);
    var urlLang = params.get("lang");
    if (urlLang === "th" || urlLang === "en") return urlLang;
    try {
      var saved = localStorage.getItem("poproom_lang");
      if (saved === "th" || saved === "en") return saved;
    } catch (e) {}
    var navLang = (navigator.language || navigator.userLanguage || "en").toLowerCase();
    return navLang.indexOf("th") === 0 ? "th" : "en";
  }

  function setLang(lang, utm) {
    var safeLang = lang === "th" ? "th" : "en";
    document.documentElement.setAttribute("lang", safeLang);
    document.querySelectorAll(".lang-btn[data-set-lang]").forEach(function (btn) {
      var active = btn.getAttribute("data-set-lang") === safeLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    if (!document.documentElement.hasAttribute("data-fixed-lang")) {
      if (safeLang === "th") {
        document.title = "POP ROOM Studio — ร้านทำเล็บเจล สปามือเท้า สันทราย เชียงใหม่ | ใกล้เซ็นทรัลเฟสติวัล รวมโชค ม.พายัพ";
      } else {
        document.title = "POP ROOM Studio — ร้านทำเล็บเจล สปา สันทราย เชียงใหม่ | Nail Salon Near Central Festival & Payap";
      }
    }

    updateMessengerPrefills(safeLang, utm);

    try {
      localStorage.setItem("poproom_lang", safeLang);
    } catch (e) {}
  }

  function initLangToggle(utm) {
    if (document.documentElement.hasAttribute("data-fixed-lang")) {
      updateMessengerPrefills(document.documentElement.getAttribute("data-fixed-lang"), utm);
      return;
    }
    setLang(detectInitialLang(), utm);
    document.querySelectorAll("button.lang-btn[data-set-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLang(btn.getAttribute("data-set-lang"), utm);
      });
    });
  }

  function initMenuTabs() {
    var tabs = document.querySelectorAll(".menu-tab");
    var cats = document.querySelectorAll(".menu-category");
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var target = tab.getAttribute("data-category");
        tabs.forEach(function (t) {
          var isActive = t === tab;
          t.classList.toggle("active", isActive);
          t.setAttribute("aria-selected", isActive ? "true" : "false");
        });
        cats.forEach(function (cat) {
          var match = target === "all" || cat.getAttribute("data-category") === target;
          cat.classList.toggle("is-hidden", !match);
        });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var utm = captureUtmParams();
    initAnalytics();
    applyConfig();
    initLangToggle(utm);
    initMenuTabs();
    bindConversionClicks(utm);
  });
})();
