/* ofertas.js: bloque de ofertas del portal de recursos. Uso: <div id="ofertas" data-orden="pato|analisis"></div> */
(function () {
  'use strict';
  var ACTIVO = true;
  var PATO_LINK = 'https://patoeditor.com/charla';
  var PROMAX_LINK = 'https://patoeditor.com/charla?ir=ia';
  var WHATSAPP = '573028662556';

  var pagina = (document.querySelector('script[data-pagina]') || {}).dataset;
  pagina = (pagina && pagina.pagina) || location.pathname.split('/').filter(Boolean).pop() || 'recursos';

  var css = '' +
    '.of{background:#0F0F14;color:#fff;font-family:Montserrat,Arial,sans-serif;padding:56px 16px 48px;line-height:1.5}' +
    '.of *{box-sizing:border-box}' +
    '.of .in{max-width:980px;margin:0 auto}' +
    '.of h2{font-size:clamp(28px,5vw,42px);line-height:1.1;margin:0 0 10px;font-weight:800;color:#fff}' +
    '.of h2 span{color:#F8B400}' +
    '.of .baj{font-size:18px;color:rgba(255,255,255,.65);margin:0 0 28px}' +
    '.of .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px}' +
    '.of .tj{background:#1a1a22;border:1px solid #2c2c38;border-radius:20px;padding:24px;display:flex;flex-direction:column}' +
    '.of .tj.dest{border:2px solid #F8B400}' +
    '.of .eti{display:inline-block;align-self:flex-start;background:#F8B400;color:#0F0F14;font-weight:800;font-size:13px;padding:4px 10px;border-radius:999px;margin-bottom:14px}' +
    '.of h3{font-size:22px;margin:0 0 6px;color:#fff;font-weight:800}' +
    '.of .gan{font-weight:700;color:#F8B400;margin:0 0 6px;font-size:17px}' +
    '.of .des{color:rgba(255,255,255,.75);font-size:16px;margin:0 0 18px}' +
    '.of .pre{margin-top:auto}' +
    '.of .antes{text-decoration:line-through;color:rgba(255,255,255,.45);font-size:16px;margin-right:6px}' +
    '.of .ahora{font-size:34px;font-weight:800;color:#fff}' +
    '.of .por{font-size:15px;color:rgba(255,255,255,.6)}' +
    '.of .tram{font-size:14px;color:rgba(255,255,255,.6);margin:4px 0 0}' +
    '.of .bot{display:block;text-align:center;background:#F8B400;color:#0F0F14;text-decoration:none;font-weight:800;font-size:17px;padding:15px 18px;border-radius:14px;margin-top:18px}' +
    '.of .bot:hover{background:#ffc933}' +
    '.of .bot.wa{background:#fff}' +
    '.of .mas{text-align:center;margin-top:40px}' +
    '.of .mas a{display:inline-block;color:#fff;border:2px solid rgba(255,255,255,.35);border-radius:999px;padding:13px 26px;font-weight:700;text-decoration:none;font-size:16px}' +
    '.of .mas a:hover{border-color:#F8B400;color:#F8B400}' +
    '.wa-flota-of{position:fixed;right:16px;bottom:var(--wa-abajo,16px);z-index:60;display:flex;align-items:center;gap:8px;background:#25D366;color:#0F0F14;font:800 16px Montserrat,Arial,sans-serif;text-decoration:none;padding:13px 18px;border-radius:999px;box-shadow:0 6px 24px rgba(0,0,0,.4)}' +
    '.wa-flota-of svg{width:22px;height:22px;flex:0 0 auto}' +
    '@media(max-width:560px){.wa-flota-of span{display:none}.wa-flota-of{padding:14px}}';

  var pato = '' +
    '<div class="tj dest"><span class="eti">50% de descuento</span>' +
    '<h3>Edición Patito</h3><p class="gan">Tú grabas. Nosotros editamos.</p>' +
    '<p class="des">Te devolvemos tu video con cortes, subtítulos, música, efectos y tu marca.</p>' +
    '<div class="pre"><span class="antes">USD 30</span><span class="ahora">USD 15</span> <span class="por">por video</span>' +
    '<p class="tram">USD 12,50 por video desde 10 videos · USD 10 por video desde 20</p></div>' +
    '<a class="bot" data-oferta="patito" href="' + PATO_LINK + '" target="_blank" rel="noopener">Quiero mi edición</a></div>' +
    '<div class="tj"><span class="eti">30% de descuento</span>' +
    '<h3>Pato IA Pro Max</h3><p class="gan">No grabas nada.</p>' +
    '<p class="des">Nos das la idea y fotos tuyas y de tu producto, y te hacemos el video completo.</p>' +
    '<div class="pre"><span class="antes">USD 80</span><span class="ahora">USD 56</span> <span class="por">por video</span></div>' +
    '<a class="bot" data-oferta="pro-max" href="' + PROMAX_LINK + '" target="_blank" rel="noopener">Quiero mi video sin grabar</a></div>';

  var msg = encodeURIComponent('Hola Joako, vengo de tus recursos (' + pagina + ') y quiero el análisis de mi parte comercial digital.');
  var analisis = '' +
    '<div class="tj"><span class="eti">30% de descuento</span>' +
    '<h3>Análisis de tu parte comercial digital</h3><p class="gan">Con Joako, uno a uno.</p>' +
    '<p class="des">Reviso contigo tu pauta, tus chats, tu CRM y tu embudo. Te entrego un informe con qué mejorar y cómo hacerlo.</p>' +
    '<div class="pre"><span class="antes">$1.000.000 COP</span><br><span class="ahora">$700.000</span> <span class="por">COP</span></div>' +
    '<a class="bot wa" data-oferta="analisis" href="https://wa.me/' + WHATSAPP + '?text=' + msg + '" target="_blank" rel="noopener">Hablar con Joako por WhatsApp</a></div>';


  function flotante(cont) {
    if (document.querySelector('.wa-flota, .wa-flota-of')) return;
    var t = encodeURIComponent('Hola Joako, estoy en tus recursos (' + pagina + ') y tengo una duda.');
    var a = document.createElement('a');
    a.className = 'wa-flota-of'; a.target = '_blank'; a.rel = 'noopener'; a.dataset.oferta = 'whatsapp-dudas';
    a.href = 'https://wa.me/' + WHATSAPP + '?text=' + t; a.setAttribute('aria-label', 'Escríbeme por WhatsApp');
    a.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.2z"/></svg><span>¿Dudas? Escríbeme</span>';
    if (cont && cont.dataset.waAbajo) a.style.setProperty('--wa-abajo', cont.dataset.waAbajo + 'px');
    document.body.appendChild(a);
  }

  function pintar() {
    var cont = document.getElementById('ofertas');
    if (!cont) { cont = document.createElement('div'); cont.id = 'ofertas'; document.body.appendChild(cont); }
    flotante(cont);
    var enBiblioteca = /^\/recursos\/?$/.test(location.pathname);
    var mas = enBiblioteca ? '' : '<div class="mas"><a href="/recursos/" data-oferta="mas-recursos">Ver más recursos gratis →</a></div>';
    if (!ACTIVO) {
      if (mas) { cont.innerHTML = '<section class="of"><div class="in">' + mas + '</div></section>'; }
      return;
    }
    var primero = cont.dataset.orden === 'analisis';
    cont.innerHTML = '<section class="of" aria-label="Ofertas"><div class="in">' +
      '<h2>Si quieres que <span>lo hagamos contigo</span></h2>' +
      '<p class="baj">Tres formas de trabajar con nosotros. Escoge la que te sirve hoy.</p>' +
      '<div class="grid">' + (primero ? analisis + pato : pato + analisis) + '</div>' + mas + '</div></section>';
  }

  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pintar); else pintar();

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-oferta]');
    if (a && window.medir) window.medir('clic_oferta', { oferta: a.dataset.oferta });
  }, true);
})();
