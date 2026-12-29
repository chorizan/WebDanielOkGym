/* =====================================================================
   OK GYM · Lógica de la página. No hace falta tocar nada aquí:
   todos los datos se editan en js/datos.js.
   ===================================================================== */
(() => {
  'use strict';
  const C = OKGYM;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const num = n => Number(n).toLocaleString('es-PE');
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const ic = (id, cls = '') => `<svg class="ic ${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const mins = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  const hora = t => { const [h, m] = t.split(':').map(Number); return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'a. m.' : 'p. m.'}`; };
  const rango = h => `${hora(h.abre)} a ${hora(h.cierra)}`;
  const alas = t => (t.startsWith('1:') ? 'a la ' : 'a las ') + t;
  const lista = a => a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1];
  const NUM_F = ['cero', 'una', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez'];
  const NUM_M = ['cero', 'un', 'dos', 'tres', 'cuatro', 'cinco'];
  const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Datos derivados (se calculan una vez y se usan en toda la página) ---- */
  const planes = C.planes;
  const pIdx = id => planes.findIndex(p => p.id === id);
  const base = planes[0];
  const destacado = planes.find(p => p.destacado) || planes[planes.length - 1];
  const h0 = C.horario[0];
  const horasDia = (mins(h0.cierra) - mins(h0.abre)) / 60;
  const frase = h => (h.dias.length === 1 ? 'los ' : 'de ') + h.nombre.toLowerCase();
  const deDia = d => C.horario.find(h => h.dias.includes(d));
  const cong = C.beneficios.find(b => b.clave === 'congelar');
  const pagosTxt = C.pagos.map((p, i) => (/^(Yape|Plin)$/.test(p) ? p : p.toLowerCase()));

  const T = {
    distrito: C.distrito,
    ciudad: C.ciudad,
    direccionCompleta: `${C.direccion}, ${C.distrito}`,
    referencia: C.referencia,
    telefono: C.telefono,
    anio: new Date().getFullYear(),
    promoTitular: C.promo.titular,
    promoExtra: C.promo.extra,
    planesLead: C.urlInscripcion ? 'Elige el plan que va contigo y completa tu inscripción en línea.' : 'Elige el plan que va contigo y te ayudamos a inscribirte por WhatsApp.',
    horarioHook: `Abierto de ${rango(h0)}, ${frase(h0)}`,
    horarioFrase: `${cap(frase(h0))}, de ${rango(h0)}`,
    horasDia: num(horasDia),
    horarioTexto: C.horario.map(h => `${frase(h)}, de ${rango(h)}`).join('; '),
    feriadosTexto: C.feriados ? `Feriados: de ${rango(C.feriados)}` : 'Feriados: cerrado.',
    zonasTitulo: `${cap(NUM_F[C.zonas.length] || String(C.zonas.length))} zonas. Cero excusas.`,
    planesTexto: `${NUM_M[planes.length] || planes.length} planes: ${lista(planes.map(p => p.nombre))}`,
    planesDiferencia: (() => {
      const extra = C.zonas.filter(z => pIdx(z.desde) > 0).map(z => z.nombre);
      return `${base.nombre} incluye ${lista(C.zonas.filter(z => pIdx(z.desde) <= 0).map(z => z.nombre))}.` +
        (extra.length ? ` ${destacado.nombre} suma ${lista(extra)}, además de beneficios extra.` : '');
    })(),
    pagosTexto: lista(pagosTxt),
    congelarRespuesta: (() => {
      if (!cong) return 'Escríbenos por WhatsApp y te contamos las condiciones.';
      const con = planes.filter(p => cong[p.id]), sin = planes.filter(p => !cong[p.id]);
      if (!con.length) return 'Por ahora nuestros planes no incluyen congelamiento.';
      const v = cong[con[0].id];
      return `Sí. Con el plan ${lista(con.map(p => p.nombre))} puedes congelarlo${typeof v === 'string' ? `: ${v}` : ''}.` +
        (sin.length ? ` El plan ${lista(sin.map(p => p.nombre))} no incluye congelamiento.` : '');
    })(),
  };
  const fill = s => String(s).replace(/\{(\w+)\}/g, (_, k) => (T[k] != null ? T[k] : '')).replace(/\.\.(?!\.)/g, '.').trim();

  const wa = msg => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(msg || C.mensajeWhatsApp)}`;
  const inscribir = plan => {
    if (C.urlInscripcion) return C.urlInscripcion + (plan ? (C.urlInscripcion.includes('?') ? '&' : '?') + 'plan=' + encodeURIComponent(plan) : '');
    return plan ? wa(`Hola, quiero inscribirme en el plan ${plan} de OK GYM.`) : '#planes';
  };
  const ext = u => (/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : '');
  const img = (src, alt, w, h) => `<img src="${esc(src)}" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async">`;

  /* ---- 3. Hero: franja roja con los nombres de las zonas (se repite hasta llenar pantallas anchas) ---- */
  const ticker = $('[data-ticker]');
  if (C.zonas.length) {
    let nombres = [];
    while (nombres.length < 10) nombres = nombres.concat(C.zonas.map(z => z.nombre));
    const set = nombres.map((t, i) => `<span class="ticker__it${i % 2 ? ' ticker__it--line' : ''}">${esc(t)}</span><svg class="ticker__sep" viewBox="12 12 250 192"><use href="#mark"/></svg>`).join('');
    ticker.innerHTML = `<div class="ticker__track"><div class="ticker__set">${set}</div><div class="ticker__set">${set}</div></div>`;
  }

  // Video de fondo opcional (datos.js → videoHero). No se carga si el visitante ahorra datos o pidió menos movimiento.
  if (C.videoHero && !reduce && !(navigator.connection && navigator.connection.saveData)) {
    const v = document.createElement('video');
    v.className = 'hero__video';
    v.muted = true; v.loop = true; v.playsInline = true; v.autoplay = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
    v.addEventListener('playing', () => v.classList.add('is-on'), { once: true });
    v.addEventListener('error', () => v.remove(), { once: true });
    v.src = C.videoHero;
    $('.hero__bg').appendChild(v);
  }

  /* ---- 4. Cifras ---- */
  const cifras = [
    { n: C.cifras.m2, suf: ' m²', t: 'para entrenar' },
    { n: C.cifras.maquinas, pre: '+', t: 'máquinas y equipos' },
    { n: horasDia, suf: ' h', t: `abierto ${frase(h0)}` },
    { n: C.cifras.extra.valor, pre: C.cifras.extra.prefijo, t: C.cifras.extra.texto },
  ];
  $('[data-cifras]').innerHTML = cifras.map((s, i) =>
    `<div class="stat" data-reveal style="--d:${i * 70}ms"><p class="stat__n">${s.pre ? `<span class="u">${esc(s.pre)}</span>` : ''}<span data-count="${s.n}">${num(s.n)}</span>${s.suf ? `<span class="u">${esc(s.suf)}</span>` : ''}</p><p class="stat__t">${esc(s.t)}</p></div>`).join('');

  /* ---- 5. Zonas ---- */
  const etiqueta = z => {
    const i = pIdx(z.desde);
    if (i <= 0) return { t: `Incluido en plan ${base.nombre}`, top: false };
    return { t: i === planes.length - 1 ? `Solo plan ${planes[i].nombre}` : `Desde plan ${planes[i].nombre}`, top: true };
  };
  const zonasEl = $('[data-zonas]');
  const nZ = C.zonas.length;
  zonasEl.dataset.n = nZ;
  // Columna de cada tarjeta en escritorio, para que cada fila entre de izquierda a derecha
  const colZ = i => (nZ === 5 ? (i < 2 ? i : i - 2) : nZ === 4 || nZ === 2 ? i % 2 : i % 3);
  zonasEl.innerHTML = C.zonas.map((z, i) => {
    const tag = etiqueta(z), n = String(i + 1).padStart(2, '0');
    return `<article class="zone" data-reveal style="--d:${colZ(i) * 120}ms">
      <span class="zone__curtain" aria-hidden="true"><svg class="zone__logo" viewBox="16 16 568 194"><use href="#logo"/></svg></span>
      <div class="zone__media ph" data-file="${esc(z.foto)}">${ic(z.icono, 'ph__icon')}${img(z.foto, z.alt, 800, 1000)}</div>
      <span class="zone__big" aria-hidden="true">${n}</span>
      <a class="zone__link" href="#planes">
        <span class="zone__num"><b>${n}</b> · ${esc(z.tipo)}</span>
        <h3 class="zone__name">${esc(z.nombre)}</h3>
        <p class="zone__benefit">${esc(z.texto)}</p>
        <span class="zone__foot"><span class="tag${tag.top ? ' tag--red' : ''}">${esc(tag.t)}</span><span class="zone__go" aria-hidden="true">${ic('arrow')}</span></span>
      </a>
    </article>`;
  }).join('');

  // Título: "Cinco zonas." en blanco y "Cero excusas." en rojo; cada palabra sube por separado
  let nw = 0;
  $('[data-titulo-zonas]').innerHTML = T.zonasTitulo.replace(/\.\s+/g, '.|').split('|').map((f, j) =>
    `<span${j ? ' class="hl"' : ''}>${f.split(' ').map(p => `<span class="w"><span style="--w:${nw++}">${esc(p)}</span></span>`).join(' ')}</span>`).join(' ');

  // Celular: barra que muestra cuánto falta deslizar y resalta la tarjeta que está al centro
  const barra = $('[data-zonas-barra] span');
  const pintarBarra = () => {
    const sw = zonasEl.scrollWidth, cw = zonasEl.clientWidth;
    if (!sw) return;
    barra.style.width = `${(cw / sw) * 100}%`;
    barra.style.left = `${(zonasEl.scrollLeft / sw) * 100}%`;
  };
  zonasEl.addEventListener('scroll', pintarBarra, { passive: true });
  addEventListener('resize', pintarBarra);
  addEventListener('hashchange', pintarBarra); // la página de zonas estaba oculta y no tenía medidas
  pintarBarra();
  if ('IntersectionObserver' in window) {
    const ioZ = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('is-active', e.intersectionRatio >= 0.6)), { root: zonasEl, threshold: [0.6] });
    $$('.zone', zonasEl).forEach(z => ioZ.observe(z));
  }

  /* ---- 6. Equipamiento ---- */
  if (C.marcas.length) { const m = $('[data-marcas]'); m.textContent = C.marcas.join(' · '); m.hidden = false; }
  $('[data-galeria]').innerHTML = C.galeria.map((g, i) =>
    `<figure class="shot ph" data-file="${esc(g.foto)}" data-reveal style="--d:${(i % 4) * 70}ms">${ic('dumbbell', 'ph__icon')}${img(g.foto, g.alt, 1200, 900)}<figcaption>${esc(g.texto)}</figcaption></figure>`).join('');

  /* ---- 7. Planes ---- */
  const incluye = (p, i) => {
    const out = [];
    if (i > 0) out.push({ more: true, t: `Todo lo de ${planes[i - 1].nombre}, más:` });
    C.zonas.filter(z => (i === 0 ? pIdx(z.desde) <= 0 : pIdx(z.desde) === i)).forEach(z => out.push({ t: `${z.nombre} · ${z.tipo}` }));
    C.beneficios.forEach(b => {
      const v = b[p.id];
      if (!v || (i > 0 && v === b[planes[i - 1].id])) return;
      out.push({ t: typeof v === 'string' ? `${b.nombre}: ${v}` : b.nombre });
    });
    return out;
  };
  const planesEl = $('[data-planes]');
  planesEl.style.setProperty('--n', planes.length);
  planesEl.innerHTML = planes.map((p, i) => {
    const top = p === destacado, href = inscribir(p.nombre);
    return `<article class="plan${top ? ' plan--top' : ''}" data-reveal style="--d:${i * 90}ms" aria-labelledby="plan-${esc(p.id)}">
      ${top ? '<p class="plan__badge">Más elegido</p>' : ''}
      <div class="plan__head">
        <h3 class="plan__name" id="plan-${esc(p.id)}">${esc(p.nombre)}</h3>
        ${p.etiqueta ? `<p class="plan__label${top ? '' : ' plan__label--base'}">${esc(p.etiqueta)}</p>` : ''}
        <p class="plan__desc">${esc(p.resumen)}</p>
      </div>
      <ul class="plan__list">${incluye(p, i).map(it => it.more ? `<li class="more">${esc(it.t)}</li>` : `<li>${ic('check')}<span>${esc(it.t)}</span></li>`).join('')}</ul>
      <a class="btn ${top ? 'btn--red' : 'btn--light'} btn--lg btn--block" href="${esc(href)}"${ext(href)}>Elegir plan</a>
      ${C.urlInscripcion ? '' : `<p class="plan__note">${ic('wa')}Te atendemos por WhatsApp</p>`}
    </article>`;
  }).join('');

  // Tabla comparativa
  const celda = v => v === true ? `${ic('check', 'yes')}<span class="sr-only">Incluido</span>`
    : (v === false || v == null) ? `${ic('x', 'no')}<span class="sr-only">No incluido</span>`
    : `<span class="txt">${esc(v)}</span>`;
  const tdTop = p => (p === destacado ? ' class="is-top"' : '');
  const grupo = (titulo, filas) => `<tbody><tr class="grp"><th scope="rowgroup" colspan="${planes.length + 1}">${titulo}</th></tr>` +
    filas.map(([nombre, vals]) => `<tr><th scope="row">${esc(nombre)}</th>${vals.map((v, j) => `<td${tdTop(planes[j])}>${celda(v)}</td>`).join('')}</tr>`).join('') + '</tbody>';
  $('[data-tabla]').innerHTML =
    `<caption class="sr-only">Comparación de los planes de OK GYM</caption>` +
    `<thead><tr><td></td>${planes.map(p => `<th scope="col"${tdTop(p)}>${esc(p.nombre)}</th>`).join('')}</tr></thead>` +
    grupo('Zonas', C.zonas.map(z => [`${z.nombre} (${z.tipo.toLowerCase()})`, planes.map((p, j) => j >= Math.max(pIdx(z.desde), 0))])) +
    grupo('Servicios', C.beneficios.map(b => [b.nombre, planes.map(p => b[p.id])])) +
    `<tfoot><tr class="ctas"><td></td>${planes.map(p => { const h = inscribir(p.nombre); return `<td${tdTop(p)}><a class="btn ${p === destacado ? 'btn--red' : 'btn--light'} btn--sm" href="${esc(h)}"${ext(h)} aria-label="Elegir plan ${esc(p.nombre)}">Elegir</a></td>`; }).join('')}</tr></tfoot>`;

  $('[data-pagos]').innerHTML = C.pagos.map(p => `<li>${esc(p)}</li>`).join('');

  /* ---- 8. Promesas ---- */
  $('[data-promesas]').innerHTML = C.promesas.map((p, i) =>
    `<li class="promise" data-reveal style="--d:${i * 80}ms">${ic(p.icono)}<h3>${esc(fill(p.titulo))}</h3><p>${esc(fill(p.texto))}</p></li>`).join('');

  /* ---- 9. Horario + estado en vivo (hora de Lima) ---- */
  const orden = [1, 2, 3, 4, 5, 6, 0];
  $('[data-horario]').innerHTML = `<caption class="sr-only">Horario de atención por día</caption><tbody>` + orden.map(d => {
    const h = deDia(d);
    return `<tr data-dia="${d}"><th scope="row">${DIAS[d]}</th><td>${h ? `${hora(h.abre)} – ${hora(h.cierra)}` : 'Cerrado'}</td></tr>`;
  }).join('') + '</tbody>';
  const ahoraLima = () => {
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Lima', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
    const g = t => parts.find(x => x.type === t).value;
    return { d: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(g('weekday')), m: Number(g('hour')) * 60 + Number(g('minute')) };
  };
  const pintarEstado = () => {
    const { d, m } = ahoraLima(), hoy = deDia(d);
    $$('[data-horario] tr').forEach(tr => tr.classList.toggle('is-today', Number(tr.dataset.dia) === d));
    let abierto = false, txt = '';
    if (hoy && m >= mins(hoy.abre) && m < mins(hoy.cierra)) { abierto = true; txt = `Abierto ahora · cierra ${alas(hora(hoy.cierra))}`; }
    else if (hoy && m < mins(hoy.abre)) txt = `Cerrado ahora · abre hoy ${alas(hora(hoy.abre))}`;
    else for (let k = 1; k <= 7; k++) {
      const dd = (d + k) % 7, h = deDia(dd);
      if (h) { txt = `Cerrado ahora · abre ${k === 1 ? 'mañana' : 'el ' + DIAS[dd].toLowerCase()} ${alas(hora(h.abre))}`; break; }
    }
    $$('[data-estado]').forEach(el => { el.textContent = txt; el.classList.toggle('is-open', abierto); }); // hero y página de horario
  };
  pintarEstado();
  setInterval(pintarEstado, 60000);
  $('[data-horario-corto]').innerHTML = C.horario.map(h => `<li><span>${esc(h.nombre)}</span><span>${hora(h.abre)} – ${hora(h.cierra)}</span></li>`).join('') +
    (C.feriados ? `<li><span>Feriados</span><span>${hora(C.feriados.abre)} – ${hora(C.feriados.cierra)}</span></li>` : '');

  /* ---- 10. Testimonios (solo si hay reales) ---- */
  if (C.testimonios.length) {
    $('#testimonios').hidden = false;
    $('[data-testimonios]').innerHTML = C.testimonios.map((t, i) =>
      `<figure class="testi" data-reveal style="--d:${i * 80}ms"><blockquote>“${esc(t.texto)}”</blockquote><figcaption>${t.foto ? img(t.foto, `Foto de ${t.nombre}`, 112, 112) : ''}<span><b>${esc(t.nombre)}</b><small>${esc(t.tiempo)}</small></span></figcaption></figure>`).join('');
  }

  /* ---- 12. FAQ ---- */
  $('[data-faq]').innerHTML = C.faq.map((f, i) =>
    `<details class="qa" name="faq"${i === 0 ? ' open' : ''}><summary>${esc(f.p)}${ic('plus', 'qa__ic')}</summary><div class="qa__a"><p>${esc(fill(f.r))}</p></div></details>`).join('');

  /* ---- Footer: redes ---- */
  const redes = { instagram: ['ig', 'Instagram'], tiktok: ['tt', 'TikTok'], facebook: ['fb', 'Facebook'] };
  $('[data-redes]').innerHTML = Object.entries(C.redes).filter(([, u]) => u)
    .map(([k, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener" aria-label="OK GYM en ${redes[k][1]}">${ic(redes[k][0])}</a>`).join('');

  /* ---- Textos y enlaces ---- */
  $$('[data-k]').forEach(el => { const v = T[el.dataset.k]; if (v != null) el.textContent = v; });
  $$('[data-wa]').forEach(a => { a.href = wa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });
  $$('[data-inscribir]').forEach(a => { const u = inscribir(a.dataset.inscribir); a.href = u; if (/^https?:/.test(u)) { a.target = '_blank'; a.rel = 'noopener'; } });
  const dig = C.telefono.replace(/\D/g, '');
  $$('[data-tel]').forEach(a => { a.href = 'tel:+' + (dig.startsWith('51') ? dig : '51' + dig.replace(/^0/, '')); });
  const q = C.mapa || `${C.direccion}, ${C.distrito}, ${C.ciudad}, Perú`;
  $$('[data-ruta]').forEach(a => { a.href = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(q); });
  $('[data-mapa]').src = 'https://www.google.com/maps?q=' + encodeURIComponent(q) + '&z=16&output=embed';
  $$('[data-legal]').forEach(a => { a.href = C.legal[a.dataset.legal] || '#'; });

  /* ---- Fotos que aún no existen: se muestra el fondo de marca ---- */
  $$('.ph img:not([onerror])').forEach(im => im.addEventListener('error', () => { im.parentNode.classList.add('no-img'); im.remove(); }, { once: true }));

  /* ---- SEO: título, descripción y schema.org con los mismos datos ---- */
  document.title = `OK GYM Fitness Club | Gimnasio en ${C.distrito}`;
  const md = $('meta[name="description"]');
  if (md) md.content = `Gimnasio en ${C.distrito}, ${C.ciudad}. Abierto ${frase(h0)} de ${rango(h0)}. Musculación, peso libre, cardio, funcional y clases. Inscríbete en OK GYM Fitness Club.`;
  const DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'ExerciseGym',
    name: 'OK GYM Fitness Club',
    url: location.href.split('#')[0],
    image: new URL('img/compartir/og-image.jpg', location.href).href,
    telephone: '+51 ' + C.telefono,
    paymentAccepted: C.pagos.join(', '),
    address: { '@type': 'PostalAddress', streetAddress: C.direccion, addressLocality: C.distrito, addressRegion: C.ciudad, addressCountry: 'PE' },
    openingHoursSpecification: C.horario.map(h => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.dias.map(d => DAY[d]), opens: h.abre, closes: h.cierra })),
    sameAs: Object.values(C.redes).filter(Boolean),
  };
  const s = document.createElement('script');
  s.type = 'application/ld+json';
  s.textContent = JSON.stringify(ld);
  document.head.appendChild(s);

  /* ---- Páginas: cada opción del menú se abre por separado (#zonas, #planes…) ---- */
  const main = $('#contenido');
  const views = $$('[data-view]', main);
  const inicio = views[0];
  const titulo = document.title;
  const enlaces = $$('.nav a, .menu__link');
  const vistaDe = id => { const el = id && document.getElementById(id); return el ? el.closest('[data-view]') : null; };
  let actual = null;

  // Al final de cada página, un enlace grande a la siguiente
  views.forEach((v, i) => {
    v.tabIndex = -1;
    if (v === inicio) return;
    const sig = views[(i + 1) % views.length];
    v.insertAdjacentHTML('beforeend', `<nav class="next" aria-label="Siguiente página"><a class="wrap next__in" href="#${sig.id || sig.firstElementChild.id}"><span class="next__txt"><span class="kicker">${sig === inicio ? 'Volver al' : 'Siguiente'}</span><span class="next__t">${esc(sig.dataset.view)}</span></span>${ic('arrow')}</a></nav>`);
  });

  /* ---- Header sólido al hacer scroll (y siempre fuera del inicio) ---- */
  const header = $('.header');
  const onScroll = () => header.classList.toggle('is-solid', window.scrollY > 24 || actual !== inicio);
  addEventListener('scroll', onScroll, { passive: true });

  const mostrar = inicial => {
    const el = location.hash.length > 1 ? document.getElementById(location.hash.slice(1)) : null;
    let v = el ? el.closest('[data-view]') : inicio;
    if (!v) { if (actual) return; v = inicio; } // p. ej. "Saltar al contenido": no cambia de página
    const cambia = v !== actual;
    actual = v;
    views.forEach(x => { x.hidden = x !== v; });
    main.classList.add('is-routed');
    enlaces.forEach(a => (vistaDe(a.hash.slice(1)) === v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
    document.title = v === inicio ? titulo : `${v.dataset.view} | OK GYM Fitness Club`;
    onScroll();
    if (!cambia || inicial) return;
    // Al cambiar de página se salta directo arriba (o al bloque pedido, p. ej. #faq), sin animar el scroll
    const r = document.documentElement.style;
    const ir = () => {
      void document.documentElement.offsetHeight; // aplica scroll-behavior:auto ya (Chrome no lo recalcula para scrollTo(0, 0))
      if (el && el !== v && el !== v.firstElementChild) el.scrollIntoView(); else scrollTo(0, 0);
    };
    r.scrollBehavior = 'auto';
    ir();
    requestAnimationFrame(() => { ir(); r.scrollBehavior = ''; }); // por si quedaba un scroll animado en curso
    v.focus({ preventScroll: true });
  };
  mostrar(true);
  addEventListener('hashchange', () => mostrar(false));

  /* ---- Menú móvil ---- */
  const btn = $('.menu-btn'), menu = $('#menu');
  const setMenu = open => {
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    btn.querySelector('use').setAttribute('href', open ? '#i-x' : '#i-menu');
    menu.classList.toggle('is-open', open);
    document.body.classList.toggle('no-scroll', open);
    document.documentElement.classList.toggle('menu-open', open);
  };
  btn.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('is-open')) { setMenu(false); btn.focus(); } });
  matchMedia('(min-width: 960px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

  /* ---- Hero en movimiento: palabra que rota, profundidad al hacer scroll y foco que sigue al mouse ---- */
  const hero = $('.hero');
  if (!reduce) {
    const palabras = $$('[data-rot] > span');
    let k = 0;
    if (palabras.length > 1) setInterval(() => {
      if (document.hidden || actual !== inicio) return;
      const antes = palabras[k];
      k = (k + 1) % palabras.length;
      antes.classList.replace('is-on', 'is-out');
      palabras[k].classList.remove('is-out');
      palabras[k].classList.add('is-on');
      setTimeout(() => antes.classList.remove('is-out'), 700);
    }, 2600);

    let alto = 0; // 0 mientras se ve otra página
    const heroScroll = () => { if (alto) hero.style.setProperty('--p', Math.min(Math.max(scrollY / alto, 0), 1).toFixed(3)); };
    const medir = () => { alto = hero.offsetHeight; heroScroll(); };
    addEventListener('scroll', heroScroll, { passive: true }); // el navegador ya manda como máximo uno por cuadro
    addEventListener('resize', medir);
    addEventListener('hashchange', medir); // al volver al inicio ya se saltó arriba: recalcula sin esperar un scroll
    medir();
    if (document.fonts) document.fonts.ready.then(medir); // la letra Oswald cambia un poco la altura al cargar

    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      let rafP = 0, ex = 0, ey = 0;
      hero.addEventListener('pointermove', e => {
        ex = e.clientX; ey = e.clientY;
        if (rafP) return;
        rafP = requestAnimationFrame(() => {
          rafP = 0;
          const r = hero.getBoundingClientRect(), x = ex - r.left, y = ey - r.top;
          hero.style.setProperty('--sx', `${x}px`);
          hero.style.setProperty('--sy', `${y}px`);
          hero.style.setProperty('--px', (x / r.width - 0.5).toFixed(3));
          hero.style.setProperty('--py', (y / r.height - 0.5).toFixed(3));
          hero.classList.add('has-pointer');
        });
      });
      hero.addEventListener('pointerleave', () => hero.classList.remove('has-pointer'));
    }
  }

  /* ---- Zonas: la tarjeta se inclina y se ilumina siguiendo el mouse (solo en computadora) ---- */
  if (!reduce && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $$('.zone').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.setProperty('--x', (x - 0.5).toFixed(3));
        card.style.setProperty('--y', (y - 0.5).toFixed(3));
        card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
      });
      card.addEventListener('pointerleave', () => { card.style.setProperty('--x', 0); card.style.setProperty('--y', 0); });
    });
  }

  /* ---- Animaciones de entrada + contador de cifras ---- */
  const contar = root => $$('[data-count]', root).forEach(el => {
    const n = Number(el.dataset.count), t0 = performance.now(), dur = 1100;
    const paso = t => { const k = Math.min((t - t0) / dur, 1); el.textContent = num(Math.round(n * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(paso); };
    requestAnimationFrame(paso);
  });
  const reveal = $$('[data-reveal]');
  if (reduce || !('IntersectionObserver' in window)) reveal.forEach(el => el.classList.add('is-in'));
  else {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('is-in');
      if (en.target.querySelector('[data-count]')) contar(en.target);
      io.unobserve(en.target);
    }), { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    reveal.forEach(el => io.observe(el));
  }

  /* ---- Aviso de borrador ---- */
  if (C.borrador) {
    document.documentElement.classList.add('draft');
    document.body.insertAdjacentHTML('beforeend', '<p class="draft-badge" role="note">Borrador · datos de ejemplo</p>');
  }
})();
