/* Two Design · Contenido editable de la invitación (igual en todos los modelos; lo propio del diseño está en modelo.js)
   La invitación trae sus textos originales. Lo que se edita en el admin se guarda en Firebase
   (eventos/{eventId}/contenido) y aquí se aplica al momento, sin recargar la página.
   Las imágenes nunca se cambian desde aquí. */
(function () {
  "use strict";

  /* Lo propio del diseño viene de modelo.js (cada modelo tiene el suyo) */
  var MODEL = window.T2D_MODELO || {};
  var EXCL = "script,style,svg,noscript,#mdl,footer,[data-t2d-skip]" + (MODEL.EXCL ? "," + MODEL.EXCL : "");
  var SEC_NAMES = MODEL.SEC_NAMES || {};
  var SECTIONS = MODEL.SECTIONS || [];
  var ICONS = MODEL.ICONS || [];
  var DEF_DATOS = MODEL.DEF_DATOS || { novios: "", iniciales: { a: "", b: "" }, fecha: "2027-01-01T16:00", fechaLimite: "2026-12-01", lugar: "", album: "", banco: {}, itinerario: [], frases: {} };
  var FRASE_NAMES = MODEL.FRASE_NAMES || {};

  /* Partes que no se editan como texto: las llena el código (nombre del invitado, cuenta regresiva…) o son de Two Design */


  /* Secciones que se pueden encender o apagar */

  var FONTS_TITLE = [
    { id: "pinyon", name: "Pinyon Script (original)", css: '"Pinyon Script",cursive', gf: "Pinyon+Script" },
    { id: "greatvibes", name: "Great Vibes", css: '"Great Vibes",cursive', gf: "Great+Vibes" },
    { id: "parisienne", name: "Parisienne", css: "Parisienne,cursive", gf: "Parisienne" },
    { id: "alexbrush", name: "Alex Brush", css: '"Alex Brush",cursive', gf: "Alex+Brush" },
    { id: "allura", name: "Allura", css: "Allura,cursive", gf: "Allura" },
    { id: "playfair", name: "Playfair Display", css: '"Playfair Display",Georgia,serif', gf: "Playfair+Display:ital,wght@0,400;0,600;1,400;1,500" },
    { id: "cormorant", name: "Cormorant Garamond", css: '"Cormorant Garamond",Georgia,serif', gf: "Cormorant+Garamond:ital,wght@0,500;0,600;1,500" }
  ];
  var FONTS_BODY = [
    { id: "cormorant", name: "Cormorant Garamond (original)", css: '"Cormorant Garamond",Georgia,serif', gf: "Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500" },
    { id: "ebgaramond", name: "EB Garamond", css: '"EB Garamond",Georgia,serif', gf: "EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500" },
    { id: "lora", name: "Lora", css: "Lora,Georgia,serif", gf: "Lora:ital,wght@0,400;0,500;0,600;1,400;1,500" },
    { id: "playfair", name: "Playfair Display", css: '"Playfair Display",Georgia,serif', gf: "Playfair+Display:ital,wght@0,400;0,600;1,400;1,500" },
    { id: "baskerville", name: "Libre Baskerville", css: '"Libre Baskerville",Georgia,serif', gf: "Libre+Baskerville:ital,wght@0,400;0,700;1,400" },
    { id: "montserrat", name: "Montserrat", css: "Montserrat,Arial,sans-serif", gf: "Montserrat:ital,wght@0,400;0,500;0,600;1,400;1,500" },
    { id: "josefin", name: "Josefin Sans", css: '"Josefin Sans",Arial,sans-serif', gf: "Josefin+Sans:ital,wght@0,400;0,600;1,400" }
  ];



  var QS = new URLSearchParams(location.search);
  var EVENT_ID = QS.get("eventId") || (window.config && window.config.event && window.config.event.defaultEventId) || "evento";
  var CACHE = "t2d-contenido-" + EVENT_ID;

  var texts = [], links = [], C = {}, D = clone(DEF_DATOS), listeners = [], scanned = false;

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function isObj(o) { return o && typeof o === "object" && !Array.isArray(o); }
  function merge(a, b) {
    var out = clone(a);
    if (!isObj(b)) return out;
    Object.keys(b).forEach(function (k) {
      var v = b[k];
      if (v === null || v === undefined || v === "") return;
      if (k === "itinerario") { out[k] = toList(v); return; }
      out[k] = isObj(v) && isObj(out[k]) ? merge(out[k], v) : v;
    });
    return out;
  }
  /* Firebase guarda las listas como objetos {0:…,1:…} */
  function toList(v) {
    if (Array.isArray(v)) return v.filter(Boolean);
    if (isObj(v)) return Object.keys(v).sort(function (a, b) { return Number(a) - Number(b); }).map(function (k) { return v[k]; }).filter(Boolean);
    return [];
  }

  function sectionOf(el) {
    var s = el.closest("#gate, header, section");
    if (!s) return "Otros";
    var key = s.id || (s.className || "").split(" ")[0];
    return SEC_NAMES[key] || "Otros";
  }

  /* Lee la invitación tal como viene (antes de aplicar cambios) */
  function scan() {
    if (scanned) return;
    scanned = true;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        var p = n.parentElement;
        if (!p || p.closest(EXCL)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var n, i = 0;
    while ((n = walker.nextNode())) {
      var v = n.nodeValue;
      texts.push({
        key: "t" + (i++), node: n, def: v,
        lead: v.match(/^\s*/)[0], trail: v.match(/\s*$/)[0],
        text: v.trim().replace(/\s+/g, " "),
        sec: sectionOf(n.parentElement)
      });
    }
    var byUrl = {}, j = 0;
    Array.prototype.forEach.call(document.querySelectorAll("a[href]"), function (a) {
      var href = a.getAttribute("href");
      if (!href || href.charAt(0) === "#" || a.closest("footer") || a.matches(".cal,#qrLink,#albumBtn")) return;
      if (!byUrl[href]) {
        byUrl[href] = { key: "l" + (j++), def: href, els: [], labels: [], sec: sectionOf(a) };
        links.push(byUrl[href]);
      }
      byUrl[href].els.push(a);
      var lbl = (a.textContent || a.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ");
      var ctx = a.parentElement && a.parentElement.querySelector("small");
      if (ctx && ctx.textContent.trim()) lbl = ctx.textContent.trim() + " · " + lbl;
      if (lbl && byUrl[href].labels.indexOf(lbl) < 0) byUrl[href].labels.push(lbl);
    });
  }

  var loadedFonts = {};
  function loadFont(f) {
    if (!f || !f.gf || loadedFonts[f.gf]) return;
    loadedFonts[f.gf] = true;
    var l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=" + f.gf + "&display=swap";
    document.head.appendChild(l);
  }
  function findFont(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return list[0]; }

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  /* Las fechas se interpretan en hora de Guatemala (UTC-6, sin horario de verano) */
  function gt(dateStr) {
    var s = String(dateStr || "");
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) s += "T00:00";
    var t = new Date(s + ":00-06:00").getTime();
    return isNaN(t) ? new Date(DEF_DATOS.fecha + ":00-06:00").getTime() : t;
  }
  function utcStamp(ms) {
    var d = new Date(ms);
    return d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) + "T" + pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + "00Z";
  }
  function calendarUrl(d) {
    var start = gt(d.fecha), end = start + 10 * 3600e3;
    return "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + encodeURIComponent("Boda de " + String(d.novios || "").replace(/\s*&\s*/, " y ")) +
      "&dates=" + utcStamp(start) + "/" + utcStamp(end) +
      "&details=" + encodeURIComponent(d.lugar || "") +
      "&location=" + encodeURIComponent(d.lugar || "");
  }

  function apply(content) {
    scan();
    C = isObj(content) ? content : {};
    var tx = isObj(C.textos) ? C.textos : {};
    texts.forEach(function (t) {
      var v = tx[t.key];
      var val = (typeof v === "string" && v.trim()) ? t.lead + v.trim() + t.trail : t.def;
      if (t.node.nodeValue !== val) t.node.nodeValue = val;
    });
    var lk = isObj(C.links) ? C.links : {};
    links.forEach(function (l) {
      var u = (typeof lk[l.key] === "string" && lk[l.key].trim()) ? lk[l.key].trim() : l.def;
      l.els.forEach(function (a) { if (a.getAttribute("href") !== u) a.setAttribute("href", u); });
    });
    var sc = isObj(C.secciones) ? C.secciones : {};
    SECTIONS.forEach(function (s) {
      var el = document.querySelector(s.sel);
      if (el) el.style.display = sc[s.k] === false ? "none" : "";
    });
    var ty = isObj(C.tipografia) ? C.tipografia : {};
    var ft = findFont(FONTS_TITLE, ty.titulo), fb = findFont(FONTS_BODY, ty.texto);
    loadFont(ft); loadFont(fb);
    var root = document.documentElement.style;
    root.setProperty("--f-title", ft.css);
    root.setProperty("--f-body", fb.css);
    root.setProperty("--st", String(Math.min(1.5, Math.max(0.7, (Number(ty.tamTitulo) || 100) / 100))));
    root.setProperty("--sb", String(Math.min(1.4, Math.max(0.75, (Number(ty.tamTexto) || 100) / 100))));
    D = merge(DEF_DATOS, C.datos);
    /* iniciales del medallón */
    var ts = document.querySelectorAll("#monoT tspan");
    if (ts.length === 3) {
      var a = String((D.iniciales && D.iniciales.a) || "G").slice(0, 2), b = String((D.iniciales && D.iniciales.b) || "J").slice(0, 2);
      if (ts[0].textContent !== a) ts[0].textContent = a;
      if (ts[2].textContent !== b) ts[2].textContent = b;
    }
    var cal = document.querySelector("a.cal");
    if (cal) cal.setAttribute("href", calendarUrl(D));
    listeners.forEach(function (fn) { try { fn(D); } catch (e) { console.warn("[T2D]", e); } });
  }

  function cached() { try { return JSON.parse(localStorage.getItem(CACHE) || "null"); } catch (e) { return null; } }
  function remember(c) { try { localStorage.setItem(CACHE, JSON.stringify(c || {})); } catch (e) {} }

  /* Escucha los cambios del admin en tiempo real */
  function connect() {
    var t0 = Date.now();
    (function wait() {
      var db = window.RSVPDatabase;
      if (db && db.subscribeToEventNode) {
        db.subscribeToEventNode(EVENT_ID, "contenido", function (c) { remember(c); apply(c || {}); },
          function (e) { console.warn("[T2D] contenido", e); });
        return;
      }
      if (Date.now() - t0 < 15000) setTimeout(wait, 120);
    })();
  }

  window.T2D = {
    EVENT_ID: EVENT_ID,
    SECTIONS: SECTIONS, FONTS_TITLE: FONTS_TITLE, FONTS_BODY: FONTS_BODY, ICONS: ICONS,
    DEF_DATOS: DEF_DATOS, FRASE_NAMES: FRASE_NAMES,
    scan: scan, apply: apply, connect: connect,
    content: function () { return clone(C); },
    datos: function () { return D; },
    frase: function (k) { return (D.frases && D.frases[k]) || DEF_DATOS.frases[k] || ""; },
    time: function () { return gt(D.fecha); },
    dayStart: function () { return gt(String(D.fecha).slice(0, 10)); },
    dayEnd: function () { return gt(String(D.fecha).slice(0, 10)) + 26 * 3600e3; },
    on: function (fn) { listeners.push(fn); },
    fields: function () { scan(); return texts.map(function (t) { return { key: t.key, sec: t.sec, text: t.text }; }); },
    linkFields: function () { scan(); return links.map(function (l) { return { key: l.key, sec: l.sec, url: l.def, label: l.labels.join(" · ") || "Enlace" }; }); }
  };

  scan();
  apply(cached() || {});
  connect();

  /* Vista previa del admin: recibe los cambios mientras se escriben (solo desde la página que la contiene) */
  if (/[?&]preview=1/.test(location.search) && window.parent !== window) {
    window.addEventListener("message", function (e) {
      if (e.source !== window.parent || !e.data || e.data.t2d !== "apply") return;
      apply(e.data.content || {});
    });
    try { window.parent.postMessage({ t2d: "ready" }, "*"); } catch (e) {}
  }
})();
