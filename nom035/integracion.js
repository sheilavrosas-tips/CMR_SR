// Eventos de integración: registro, bitácora y fotos (evidencia de 8.1 c), 8.2 d), e) y f), y 5.7)
const TIPOS_EVENTO = {
  convivencia:['Convivencia o celebración', ['d1']], deportiva:['Actividad cultural o deportiva', ['d4']], familiar:['Integración familiar', ['e4']],
  seguimiento:['Reunión de seguimiento', ['d2','c3']], ayuda:['Intercambio de conocimientos o ayuda mutua', ['d3']], reconocimiento:['Reconocimiento al personal', ['f1','f2']],
  difusion:['Plática o difusión de la NOM-035', ['g1','g3']], otro:['Otro', []]
};
const TEMAS_57 = { a:'Política de prevención de riesgos psicosociales', b:'Medidas contra la violencia laboral y las prácticas opuestas al entorno favorable', c:'Medidas y acciones de prevención de los factores de riesgo psicosocial', d:'Cómo presentar quejas y denunciar violencia laboral', f:'Posibles alteraciones a la salud por los factores de riesgo psicosocial' };
const numeralDe = k => `8.2 ${k[0]}) ${k[1]}`;
const hoyISO = () => new Date().toLocaleDateString('en-CA');
let FOTOS = {}; // direcciones temporales de fotos privadas
const urlFoto = f => FOTOS[f] || '';
async function firmarFotos(){
  const faltan = D.integracion.flatMap(e => e.fotos).filter(f => !FOTOS[f]); if (!faltan.length) return;
  const { data, error } = await nube.storage.from('nom035-fotos').createSignedUrls(faltan, 43200); if (error) throw new Error('No se pudieron cargar las fotos. Recarga la página.');
  for (const x of data) if (x.signedUrl) FOTOS[x.path] = x.signedUrl;
}
const borrarArchivos = async l => { if (l.length) { const { error } = await nube.storage.from('nom035-fotos').remove(l); if (error) console.error('Quedaron fotos sin borrar:', error.message); } };
const ordenados = () => [...D.integracion].sort((a, b) => b.fecha.localeCompare(a.fecha));

function pintarIntegracion(){
  const l = ordenados();
  $('#s-integracion').innerHTML = `<div class="fila-top"><p style="font-size:.84rem;color:var(--text2);max-width:62ch">Registra convivencias, reuniones, reconocimientos y pláticas. Las fotos y la bitácora se agregan solas a la carpeta para la STPS.</p><button class="btn btn-primary" onclick="formEvento()">Registrar evento</button></div>
    ${l.length ? `<div class="eventos">${l.map(e => `<button class="evento" data-evento="${e.id}">${e.fotos.length ? `<img class="portada" src="${urlFoto(e.fotos[0])}" alt="">` : '<span class="portada">Sin fotos</span>'}<span class="cuerpo"><span class="badge ${e.tipo === 'difusion' ? 'badge-blue' : 'badge-green'}">${TIPOS_EVENTO[e.tipo][0]}</span><strong>${esc(e.nombre)}</strong>${fecha(e.fecha)} · ${e.asistentes} ${e.asistentes === 1 ? 'persona' : 'personas'} · ${e.fotos.length} ${e.fotos.length === 1 ? 'foto' : 'fotos'}</span></button>`).join('')}</div>`
      : '<div class="card"><p class="vacio">Todavía no hay eventos. Registra el primero, aunque ya haya pasado: puedes poner la fecha en que ocurrió.</p></div>'}`;
}
function mostrar(html, id){
  $('#detalle').innerHTML = html; sucio = false;
  if (!$('#ventana').classList.contains('open')) { previo = id; $('#ventana').classList.add('open'); }
  $('#detalle').scrollTop = 0; $('[data-cerrar]').focus();
}
const cabeza = t => `<div class="modal-title"><span id="v-titulo">${t}</span><button class="modal-close" data-cerrar aria-label="Cerrar">✕</button></div>`;
const actualizar = e => { const i = D.integracion.findIndex(x => x.id === e.id); i < 0 ? D.integracion.push(e) : D.integracion[i] = e; pintar(); };

function formEvento(id){
  const e = D.integracion.find(x => x.id === id) || { tipo:'', temas:[], fecha:hoyISO() }, v = k => esc(e[k] ?? '');
  mostrar(`${cabeza(id ? 'Editar evento' : 'Registrar evento')}<form id="f-evento">
    <div class="grid-2">
      <div class="form-group"><label for="e-nombre">Nombre del evento</label><input class="form-control" id="e-nombre" maxlength="120" required value="${v('nombre')}" placeholder="Convivio de fin de año"></div>
      <div class="form-group"><label for="e-tipo">Tipo</label><select class="form-control" id="e-tipo" required><option value="">Elegir</option>${Object.entries(TIPOS_EVENTO).map(([k, [t]]) => `<option value="${k}" ${e.tipo === k ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
      <div class="form-group"><label for="e-fecha">Fecha</label><input class="form-control" type="date" id="e-fecha" required value="${v('fecha')}"></div>
      <div class="form-group"><label for="e-asistentes">Personas que participaron</label><input class="form-control" type="number" min="1" max="500" id="e-asistentes" required value="${v('asistentes')}"></div>
      <div class="form-group"><label for="e-lugar">Lugar (opcional)</label><input class="form-control" id="e-lugar" maxlength="160" value="${v('lugar')}"></div>
      <div class="form-group"><label for="e-organiza">Quién organizó (opcional)</label><input class="form-control" id="e-organiza" maxlength="120" value="${v('organiza')}"></div>
    </div>
    <fieldset class="info-box temas" id="e-temas" style="border:none" ${e.tipo === 'difusion' ? '' : 'hidden'}><strong>¿De qué temas se informó?</strong>${Object.entries(TEMAS_57).map(([k, t]) => `<label><input type="checkbox" value="${k}" ${e.temas.includes(k) ? 'checked' : ''}>${t}</label>`).join('')}</fieldset>
    <div class="form-group"><label for="e-descripcion">Qué se hizo</label><textarea class="form-control" id="e-descripcion" rows="3" maxlength="3000" required>${v('descripcion')}</textarea></div>
    <div class="form-group"><label for="e-participantes">Nombres de quienes participaron (opcional)</label><textarea class="form-control" id="e-participantes" rows="2" maxlength="1500">${v('participantes')}</textarea></div>
    <p class="falla" id="falla-ev" role="alert"></p><div class="acciones"><button class="btn btn-primary">${id ? 'Guardar cambios' : 'Guardar y agregar fotos'}</button></div></form>`, id);
  $('#e-tipo').onchange = () => { $('#e-temas').hidden = $('#e-tipo').value !== 'difusion'; };
  $('#f-evento').onsubmit = async x => { x.preventDefault(); const boton = x.submitter; if (boton) boton.disabled = true;
    const b = { id, temas:[...document.querySelectorAll('#e-temas :checked')].map(c => c.value) };
    for (const k of ['nombre','tipo','fecha','asistentes','lugar','organiza','descripcion','participantes']) b[k] = $('#e-' + k).value;
    try { const n = await api('/evento', b); actualizar(n); verEvento(n.id); toast('Evento guardado'); }
    catch (y) { $('#falla-ev').textContent = y.message; if (boton) boton.disabled = false; }
  };
}

function verEvento(id){
  const e = D.integracion.find(x => x.id === id); if (!e) return;
  const nums = TIPOS_EVENTO[e.tipo][1].map(numeralDe).join(', ');
  mostrar(`${cabeza(esc(e.nombre))}
    ${dl([['Tipo', TIPOS_EVENTO[e.tipo][0]], ['Fecha', fecha(e.fecha)], ['Participaron', e.asistentes], ['Lugar', esc(e.lugar)], ['Organizó', esc(e.organiza)], ['Sirve de evidencia para', e.tipo === 'difusion' ? '5.7 ' + e.temas.map(t => t + ')').join(', ') : nums || '8.1 c)']])}
    <div class="relato">${esc(e.descripcion)}</div>${e.participantes ? `<p style="font-size:.82rem;margin-bottom:14px"><strong>Participantes:</strong> ${esc(e.participantes)}</p>` : ''}
    <h3>Fotos <span class="count">${e.fotos.length}</span></h3>
    <div class="fotos">${e.fotos.map((f, i) => `<figure><a href="${urlFoto(f)}" target="_blank"><img src="${urlFoto(f)}" alt="Foto ${i + 1} de ${esc(e.nombre)}"></a><button data-quitar="${f}" aria-label="Quitar foto ${i + 1}">✕</button></figure>`).join('')}</div>
    <div class="dropzone" id="zona"><input type="file" id="k-fotos" accept="image/*" multiple aria-label="Agregar fotos"><p id="zona-t"><strong>Agregar fotos</strong><br>Elige varias o arrástralas aquí. Avisa a las personas que aparecen que se usarán como evidencia.</p></div>
    <p class="falla" id="falla-fotos" role="alert" style="white-space:pre-line;margin-top:8px"></p>
    <h3>Bitácora</h3><ul class="hilo">${e.bitacora.map(b => `<li><small>${fecha(b.fecha)}</small>${esc(b.texto)}</li>`).join('') || '<li>Sin notas. Anota acuerdos, comentarios del equipo o lo que quedó pendiente.</li>'}</ul>
    <form id="f-nota"><div class="medida" style="border:none;padding:0"><div class="rejilla"><div class="form-group"><label for="n-texto">Nueva nota</label><textarea class="form-control" id="n-texto" rows="2" maxlength="2000" required></textarea></div><div class="form-group"><label for="n-fecha">Fecha</label><input class="form-control" type="date" id="n-fecha" required value="${hoyISO()}"></div></div></div>
    <p class="falla" id="falla-nota" role="alert"></p><div class="acciones" style="margin-top:4px"><button type="button" class="btn btn-red" id="b-borrar">Borrar evento</button><button type="button" class="btn btn-secondary" id="b-editar">Editar datos</button><button class="btn btn-primary">Agregar nota</button></div></form>`, id);
  const descartar = () => !$('#n-texto').value.trim() || confirm('La nota que escribiste no se ha agregado y se perderá. ¿Continuar?');
  $('#b-editar').onclick = () => { if (descartar()) formEvento(id); };
  $('#b-borrar').onclick = async () => { if (!confirm(`Se borrará «${e.nombre}» con su bitácora y ${e.fotos.length} fotos. No se puede deshacer. ¿Borrar?`)) return;
    try { await api('/evento/borrar', { id }); await borrarArchivos(e.fotos); D.integracion = D.integracion.filter(x => x.id !== id); sucio = false; cerrar(); pintar(); toast('Evento borrado'); } catch (x) { $('#falla-nota').textContent = x.message; } };
  $('#f-nota').onsubmit = async x => { x.preventDefault(); try { const n = await api('/evento/nota', { id, texto:$('#n-texto').value, fecha:$('#n-fecha').value }); actualizar(n); verEvento(id); toast('Nota agregada'); } catch (y) { $('#falla-nota').textContent = y.message; } };
  $('#detalle').querySelectorAll('[data-quitar]').forEach(b => b.onclick = async () => { if (!descartar() || !confirm('¿Quitar esta foto? No se puede deshacer.')) return; try { actualizar(await api('/foto/borrar', { id, foto:b.dataset.quitar })); await borrarArchivos([b.dataset.quitar]); verEvento(id); } catch (x) { $('#falla-fotos').textContent = x.message; } });
  const zona = $('#zona'); zona.ondragover = () => zona.classList.add('drag-over'); zona.ondragleave = zona.ondrop = () => zona.classList.remove('drag-over');
  $('#k-fotos').onchange = async x => { const nota = $('#n-texto').value, malas = await subirFotos(id, [...x.target.files]); if (!$('#zona')) return; verEvento(id); if (nota) { $('#n-texto').value = nota; sucio = true; } $('#falla-fotos').textContent = malas.join('\n'); };
}
// Reduce la foto y la vuelve a codificar: así también se eliminan la ubicación y los datos del teléfono
async function reducir(archivo, lado = 1600){
  const m = await createImageBitmap(archivo), k = Math.min(1, lado / Math.max(m.width, m.height)), c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(m.width * k)); c.height = Math.max(1, Math.round(m.height * k));
  const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(m, 0, 0, c.width, c.height); m.close();
  const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', .82)); if (!blob) throw 0;
  return { blob, ancho:c.width, alto:c.height };
}
async function subirFotos(id, archivos){
  const malas = []; let hechas = 0; $('#k-fotos').disabled = true;
  for (const [i, a] of archivos.entries()) {
    if ($('#zona-t')) $('#zona-t').textContent = `Subiendo foto ${i + 1} de ${archivos.length}…`;
    let foto; try { foto = await reducir(a); } catch { malas.push(`${a.name}: no se pudo abrir. Si es de iPhone (HEIC), guárdala como JPG.`); continue; }
    try {
      const ruta = id + '/' + crypto.randomUUID() + '.jpg', { error } = await nube.storage.from('nom035-fotos').upload(ruta, foto.blob, { contentType:'image/jpeg' });
      if (error) throw new Error('no se pudo subir. Intenta de nuevo.');
      let j; try { j = await api('/foto', { id, foto:ruta }); } catch (x) { await borrarArchivos([ruta]); throw x; }
      FOTOS[ruta] = URL.createObjectURL(foto.blob); actualizar(j); hechas++;
    }
    catch (x) { malas.push(`${a.name}: ${x.message}`); }
  }
  if (hechas) toast(hechas === 1 ? 'Foto agregada' : hechas + ' fotos agregadas'); return malas;
}
