/* Two Design · Mensajes para enviar por WhatsApp (los usan el admin y el panel de los novios).
   Variables: {nombre} {pases} {link} {novios} {fecha_limite}
   Formato de WhatsApp: *negrita*  _cursiva_ */
(function () {
  "use strict";
  var DEF = {
    invitacion:
      "*¡Hola, {nombre}!*\n\n" +
      "Con mucha ilusión queremos compartir con ustedes un momento muy especial para nosotros, *¡Nos casamos!* 💍\n\n" +
      "Aquí pueden encontrar nuestra invitación con todos los detalles de este día tan importante\n\n" +
      "💌 {link}\n\n" +
      "_Nos hará muy felices contar con su presencia y celebrar juntos el comienzo de esta nueva etapa..._\n\n" +
      "Con cariño,\n*{novios}*",
    recordatorio1:
      "*¡Hola, {nombre}!*\n\n" +
      "Esperamos que estén muy bien. Faltan dos semanas para cerrar las confirmaciones de nuestra boda y nos encantaría saber si nos acompañan 💍\n\n" +
      "Pueden confirmar aquí antes del *{fecha_limite}*\n\n" +
      "💌 {link}\n\n" +
      "_¡Nos hará muy felices celebrar este día con ustedes!_\n\n" +
      "Con cariño,\n*{novios}*",
    recordatorio2:
      "*¡Hola, {nombre}!*\n\n" +
      "Les escribimos con mucho cariño porque solo queda una semana para confirmar su asistencia a nuestra boda 💍\n\n" +
      "Por favor confírmennos antes del *{fecha_limite}* aquí:\n\n" +
      "💌 {link}\n\n" +
      "_Su presencia es muy importante para nosotros._\n\n" +
      "Con cariño,\n*{novios}*"
  };
  var NAMES = {
    invitacion: "Invitación",
    recordatorio1: "Recordatorio 1 · 2 semanas antes",
    recordatorio2: "Recordatorio 2 · 1 semana antes"
  };
  var VARS = [
    ["{nombre}", "Nombre de la invitación"],
    ["{pases}", "Número de pases"],
    ["{link}", "Link personal de la invitación"],
    ["{novios}", "Nombres de los novios"],
    ["{fecha_limite}", "Fecha límite para confirmar"]
  ];
  var MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

  /* "2027-03-15" → "15 de marzo" */
  function fechaLarga(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || ""));
    return m ? Number(m[3]) + " de " + MESES[Number(m[2]) - 1] : "";
  }

  function render(tpl, v) {
    v = v || {};
    return String(tpl || "").replace(/\{(nombre|pases|link|novios|fecha_limite)\}/g, function (_, k) {
      return v[k] == null ? "" : String(v[k]);
    });
  }

  /* Link personal: base configurada en el admin, o la dirección del sitio donde se abre */
  function inviteLink(base, id, eventId) {
    var u;
    try { u = new URL(base && /^https?:\/\//i.test(base) ? base : "./", base && /^https?:\/\//i.test(base) ? undefined : location.href); }
    catch (e) { u = new URL("./", location.href); }
    u.hash = "";
    u.search = "";
    u.searchParams.set("id", id);
    if (eventId) u.searchParams.set("eventId", eventId);
    return u.toString();
  }

  window.T2D_MSG = { DEF: DEF, NAMES: NAMES, VARS: VARS, render: render, fechaLarga: fechaLarga, inviteLink: inviteLink };
})();
