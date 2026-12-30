// Carpeta de cumplimiento NOM-035 para centros de hasta 15 trabajadores (numeral 2, inciso a)
// [clave, lo que pide el numeral 8.2, texto sugerido de cómo hacerlo en un equipo pequeño, evidencia sugerida]
const MEDIDAS = {
  a:['Liderazgo y relaciones en el trabajo', [
    ['Manejo de conflictos, distribución de los tiempos y prioridades de trabajo','Reunión semanal breve para repartir tiempos y prioridades. Los conflictos se hablan con el responsable y se registra el acuerdo.','Minutas de reunión'],
    ['Lineamientos para prohibir la discriminación y fomentar la equidad y el respeto','La política prohíbe toda discriminación y se entrega a cada trabajador.','Política firmada'],
    ['Comunicación entre jefes y trabajadores, y entre los trabajadores','Grupo de mensajes de trabajo y reunión periódica con todo el equipo.','Minutas o capturas de avisos'],
    ['Instrucciones claras para atender problemas que limitan el trabajo','Quien detecta un problema avisa a su jefe directo, que responde el mismo día o acuerda una fecha.','Instrucción difundida por escrito'],
    ['Capacitación y sensibilización de directivos y supervisores','Plática anual a quienes dirigen personal sobre riesgos psicosociales, manejo de conflictos y trato respetuoso.','Constancia o lista de asistencia']]],
  b:['Cargas de trabajo', [
    ['Distribución equitativa de la carga de trabajo','Revisión mensual de tareas por persona y ajuste cuando alguien tiene exceso.','Relación de tareas por persona'],
    ['Planificación del trabajo con pausas, descansos y rotación','El plan de trabajo incluye las pausas y el descanso de la jornada; las tareas pesadas se alternan.','Plan u horario de trabajo'],
    ['Instructivos o procedimientos que definan tareas y responsabilidades','Cada puesto tiene una descripción escrita de funciones y responsabilidades.','Descripciones de puesto firmadas']]],
  c:['Control sobre el trabajo', [
    ['Participación en decisiones sobre la organización del trabajo','Antes de cambiar la forma de trabajar se consulta a quienes realizan la tarea.','Minutas con propuestas'],
    ['Margen de libertad y desarrollo de nuevas habilidades','Cada persona acuerda con su jefe cómo organizar sus tareas y qué habilidad desarrollará en el año.','Acuerdo o plan individual'],
    ['Reuniones para detectar mejoras y resolver problemas','Reunión de mejora al menos cada seis meses con acuerdos y responsables.','Minuta con acuerdos']]],
  d:['Apoyo social', [
    ['Relaciones de apoyo entre trabajadores, jefes y patrón','Convivencias del equipo y trato directo con la dirección.','Registro de eventos con fotos'],
    ['Reuniones periódicas (semestrales o anuales) de seguimiento al apoyo social','Reunión semestral de seguimiento, y extraordinaria si ocurre un hecho que ponga en riesgo la salud.','Minuta de seguimiento'],
    ['Ayuda mutua e intercambio de conocimientos','El personal con experiencia acompaña a quien ingresa o aprende una tarea nueva.','Registro de acompañamiento'],
    ['Fomento de actividades culturales y deportivas, con equipos y útiles','Al menos una actividad cultural o deportiva al año, con el material a cargo del centro de trabajo.','Fotos y comprobante de materiales']]],
  e:['Equilibrio trabajo-familia', [
    ['Participación en la definición de horarios, cuando el trabajo lo permita','Los horarios y cambios de turno se acuerdan con cada trabajador.','Horarios acordados'],
    ['Límites para evitar jornadas superiores a las de la Ley Federal del Trabajo','El tiempo extra se autoriza por escrito y se respeta el límite legal.','Registro de asistencia'],
    ['Apoyos para atender emergencias familiares','Permiso inmediato en emergencias familiares, que el trabajador comprueba después. Los casos se definen de común acuerdo.','Lineamiento y permisos otorgados'],
    ['Actividades de integración familiar, previo acuerdo con los trabajadores','Una actividad anual abierta a las familias, si el equipo está de acuerdo.','Fotos del evento']]],
  f:['Reconocimiento en el trabajo', [
    ['Reconocer el desempeño sobresaliente','Evaluación anual del desempeño y reconocimiento a los resultados sobresalientes.','Evaluación y reconocimiento entregado'],
    ['Difundir los logros de los trabajadores sobresalientes','Los logros se comunican en la reunión del equipo o en el tablero de avisos.','Aviso publicado o foto'],
    ['En su caso, expresar las posibilidades de desarrollo','En la evaluación anual se platica con cada persona sobre sus opciones de crecimiento.','Evaluación firmada']]],
  g:['Prevención de la violencia laboral', [
    ['Difundir información sobre la violencia laboral a trabajadores y jefes','Plática y cartel sobre qué es la violencia laboral y qué conductas no se toleran.','Lista de asistencia y foto del cartel'],
    ['Procedimiento de actuación y seguimiento, y capacitación del responsable','Se aplica el procedimiento de atención de quejas de esta carpeta. El responsable y el suplente reciben capacitación.','Procedimiento y constancia'],
    ['Informar cómo denunciar actos de violencia laboral','Código QR del buzón colocado en un lugar visible y explicado a todo el personal.','Foto del cartel colocado']]],
  h:['Información y comunicación', [
    ['Comunicación directa y frecuente sobre problemas del trabajo','El jefe directo habla con cada persona al menos una vez por semana sobre su trabajo.','Minutas o mensajes'],
    ['Difundir los cambios en la organización o en las condiciones de trabajo','Los cambios se avisan por escrito antes de aplicarse.','Avisos emitidos'],
    ['Que los trabajadores opinen sobre problemas y mejoras','Espacio para propuestas en cada reunión y buzón disponible todo el año.','Minutas con opiniones']]],
  i:['Capacitación y adiestramiento', [
    ['Analizar la relación entre capacitación y tareas','Revisión anual de lo que cada puesto necesita saber frente a la capacitación recibida.','Cuadro de puestos y cursos'],
    ['Que los trabajadores señalen sus necesidades de capacitación','Cada persona indica qué capacitación necesita para sus actividades.','Formato contestado'],
    ['Detección de necesidades de capacitación al menos cada dos años','Detección de necesidades cada dos años, integrada al programa de capacitación.','Detección y programa']]]
};
const CLAVES = Object.entries(MEDIDAS).flatMap(([l, [, x]]) => x.map((_, i) => l + (i + 1)));
const medidaDe = k => ({ estado:'pendiente', accion:'', evidencia:'', fecha:'', ...D.carpeta.medidas[k] });
const eventosDe = k => D.integracion.filter(e => TIPOS_EVENTO[e.tipo][1].includes(k) || (e.tipo === 'difusion' && k === 'g3' && e.temas.includes('d')));
const DATOS = { razon:'Razón social', representante:'Representante legal o patrón', cargo:'Cargo del representante', rfc:'RFC', registro:'Registro patronal IMSS', actividad:'Actividad principal', domicilio:'Domicilio del centro de trabajo' };

// Implementada de verdad: dice cómo se hace y tiene evidencia o un evento que la respalde
const hecha = k => { const m = medidaDe(k); return m.estado === 'implementada' && !!m.accion && (!!m.evidencia || eventosDe(k).length > 0); };
const sinNombre = () => ['Responsable de Recursos Humanos','Contacto suplente'].filter(n => [D.config.responsable, D.config.suplente].includes(n)).length;
// ---------- Avance: solo cuenta lo que tiene registro ----------
function avance(){
  const d = D.carpeta.datos, con = CLAVES.filter(hecha).length, incompletas = CLAVES.filter(k => medidaDe(k).estado === 'implementada' && !hecha(k)).length, prog = CLAVES.filter(k => medidaDe(k).estado === 'programada').length;
  const temas = Object.keys(TEMAS_57).filter(t => D.integracion.some(e => e.temas.includes(t)));
  const ats = D.casos.filter(c => c.tipo === 'evento' && !c.ejemplo), sinCanal = ats.filter(c => !c.canalizacion && (!c.resultado || c.resultado.valoracion) && c.estado !== 'cerrado').length;
  const pub = !!D.config.baseUrl, faltan = [...Object.keys(DATOS), 'trabajadores'].filter(k => !d[k]).length, nombres = sinNombre();
  return [
    { num:'2 a)', titulo:'Datos del centro de trabajo', ok:!faltan && !nombres, detalle:[faltan ? `Faltan ${faltan} datos` : '', nombres ? 'Escribe en Códigos QR el nombre de quien recibe las quejas y de su suplente' : ''].filter(Boolean).join('. ') || 'Completos' },
    { num:'5.1', titulo:'Política de prevención de riesgos psicosociales', ok:!!d.politica && !!d.representante, detalle:d.politica ? `Vigente desde el ${fecha(d.politica)}` + (d.representante ? '' : '. Falta el representante que la firma') : 'La carpeta incluye el texto: imprímela, fírmala y registra la fecha' },
    { num:'5.4, 8.1 y 8.2', titulo:'Medidas de prevención', ok:con === CLAVES.length, detalle:`${con} de ${CLAVES.length} implementadas${prog ? `, ${prog} programadas` : ''}${incompletas ? `. ${incompletas} marcadas sin explicar cómo se hacen o sin evidencia` : ''}` },
    { num:'8.1 b)', titulo:'Mecanismo seguro y confidencial de quejas', ok:pub, detalle:pub ? 'Buzón publicado' : 'El buzón todavía no está en servicio: faltan los nombres o la clave del suplente' },
    { num:'5.5', titulo:'Acontecimientos traumáticos severos', ok:pub && !sinCanal, detalle:sinCanal ? `${sinCanal} ${sinCanal === 1 ? 'reporte sin resolver' : 'reportes sin resolver'}: falta el cuestionario o la canalización` : pub ? 'Sin reportes pendientes' : 'El código QR para reportarlos todavía no está en servicio' },
    { num:'5.7', titulo:'Difusión a los trabajadores', ok:temas.length === 5, detalle:temas.length === 5 ? 'Los 5 temas informados' : `${temas.length} de 5 temas. Registra una plática en Eventos de integración` },
    { num:'8.1 c)', titulo:'Sentido de pertenencia y convivencia', ok:D.integracion.some(e => e.tipo !== 'difusion' && e.fotos.length), detalle:D.integracion.some(e => e.tipo !== 'difusion') ? (D.integracion.some(e => e.tipo !== 'difusion' && e.fotos.length) ? 'Eventos registrados con fotos' : 'Hay eventos, pero sin fotos') : 'Registra al menos un evento de integración con fotos' }
  ];
}
function pintarAvance(){
  const a = avance(), listos = a.filter(x => x.ok).length, mas = Number(D.carpeta.datos.trabajadores) > 15;
  $('#avance').innerHTML = `<div class="fila-top"><div><div class="card-title" style="margin:0">${listos} de ${a.length} apartados con evidencia</div><p style="font-size:.8rem;color:var(--text2);margin-top:3px">Puedes generar la carpeta en cualquier momento. Lo que falte saldrá marcado «Por completar».</p></div><button class="btn btn-primary" id="b-word" ${mas ? 'disabled' : ''}>Integrar carpeta en Word</button></div>
    ${mas ? '<p class="falla" style="margin-bottom:8px">Con más de 15 trabajadores la norma pide también identificar y analizar los riesgos psicosociales (numerales 5.2 o 5.3, 5.6, 5.8 y capítulo 7). Esta carpeta no los cubre.</p>' : ''}<p class="falla" id="falla-word" role="alert"></p>
    <ul class="falta">${a.map(x => `<li><span class="badge ${x.ok ? 'badge-green' : 'badge-yellow'}">${x.ok ? 'Con evidencia' : 'Por completar'}</span><span><strong>${x.num} ${x.titulo}</strong><small>${esc(x.detalle)}</small></span></li>`).join('')}</ul>`;
  $('#b-word').onclick = integrarCarpeta;
}
const cuenta = l => { const n = MEDIDAS[l][1].length, k = MEDIDAS[l][1].filter((_, i) => hecha(l + (i + 1))).length; return `${k} de ${n} implementadas`; };
function pintarCarpeta(){
  const d = D.carpeta.datos;
  $('#s-carpeta').innerHTML = `<div class="card" id="avance"></div>
    <form id="f-carpeta"><div class="card"><div class="card-title">Datos del centro de trabajo</div><div class="grid-2">
      ${Object.entries(DATOS).map(([k, t]) => `<div class="form-group" ${k === 'domicilio' ? 'style="grid-column:1/-1"' : ''}><label for="d-${k}">${t}</label><input class="form-control" id="d-${k}" maxlength="250" value="${esc(d[k])}"></div>`).join('')}
      <div class="form-group"><label for="d-trabajadores">Número de trabajadores</label><input class="form-control" type="number" min="1" id="d-trabajadores" value="${esc(d.trabajadores)}"></div>
      <div class="form-group"><label for="d-politica">Fecha en que se firmó la política</label><input class="form-control" type="date" id="d-politica" value="${esc(d.politica)}"></div></div></div>
    <div class="card"><div class="card-title">Medidas de prevención del numeral 8.2</div><p style="font-size:.82rem;color:var(--text2);margin-bottom:12px">Marca «Implementada» solo si ya se hace y puedes mostrarlo: el inspector entrevista a un trabajador para comprobarlo.</p>
      ${Object.entries(MEDIDAS).map(([l, [t, x]]) => `<details class="inciso"><summary>${l}) ${t} <span data-cuenta="${l}">${cuenta(l)}</span></summary>${x.map(([p, sug, evi], i) => { const k = l + (i + 1), m = medidaDe(k), ev = eventosDe(k); return `<div class="medida" data-k="${k}"><p>${i + 1}) ${p}</p><div class="rejilla">
        <div class="form-group"><label for="a-${k}">Cómo lo hacemos</label><textarea class="form-control" id="a-${k}" rows="2" maxlength="1200" placeholder="${esc(sug)}">${esc(m.accion)}</textarea><button type="button" class="btn btn-secondary btn-xs" data-sugerir="${k}" style="margin-top:6px" ${m.accion ? 'hidden' : ''}>Usar texto sugerido</button></div>
        <div class="form-group"><label for="s-${k}">Estado</label><select class="form-control" id="s-${k}">${[['pendiente','Pendiente'],['programada','Programada'],['implementada','Implementada']].map(([v, n]) => `<option value="${v}" ${m.estado === v ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
        <div class="form-group"><label for="v-${k}">Evidencia</label><input class="form-control" id="v-${k}" maxlength="400" placeholder="${esc(evi)}" value="${esc(m.evidencia)}"></div>
        <div class="form-group"><label for="f-${k}">Desde cuándo, o para cuándo</label><input class="form-control" type="date" id="f-${k}" value="${esc(m.fecha)}"></div></div>
        ${ev.length ? `<p style="font-size:.78rem;font-weight:500;color:var(--text2)">Eventos registrados que lo respaldan: ${ev.map(e => esc(e.nombre)).join(', ')}</p>` : ''}</div>`; }).join('')}</details>`).join('')}
    </div></form>
    <div class="card"><div class="card-title">Antes de la visita</div><ul style="font-size:.84rem;line-height:1.7;padding-left:18px;color:var(--text2)"><li>Imprime la carpeta, firma la política y pide las firmas de la constancia de difusión.</li><li>De 1 a 15 trabajadores, el inspector entrevista a uno. Todos deben conocer la política y saber usar el buzón.</li><li>Conserva las evidencias al menos un año. Pueden mostrarse impresas o en medios electrónicos (numeral 10.4).</li><li>Los expedientes con nombre no van en la carpeta. Muéstralos por separado y solo si la autoridad los pide.</li></ul></div>`;
  pintarAvance();
  $('#f-carpeta').onsubmit = e => e.preventDefault();
  $('#f-carpeta').onchange = guardarCarpeta;
  $('#f-carpeta').querySelectorAll('[data-sugerir]').forEach(b => b.onclick = () => { const k = b.dataset.sugerir, [, sug, evi] = MEDIDAS[k[0]][1][k[1] - 1]; $('#a-' + k).value = sug; if (!$('#v-' + k).value) $('#v-' + k).value = evi; b.hidden = true; guardarCarpeta(); });
}
let _cola = Promise.resolve(true);
function guardarCarpeta(){ // en fila, para que un guardado lento no pise a otro más nuevo
  const datos = {}, medidas = {};
  for (const k of [...Object.keys(DATOS), 'trabajadores', 'politica']) datos[k] = $('#d-' + k).value;
  for (const k of CLAVES) { const m = { estado:$('#s-' + k).value, accion:$('#a-' + k).value, evidencia:$('#v-' + k).value, fecha:$('#f-' + k).value }; if (m.estado !== 'pendiente' || m.accion || m.evidencia || m.fecha) medidas[k] = m; }
  return _cola = _cola.then(async () => {
    try { D.carpeta = await api('/carpeta', { datos, medidas }); if (seccion === 'carpeta') { pintarAvance(); document.querySelectorAll('[data-cuenta]').forEach(s => s.textContent = cuenta(s.dataset.cuenta)); } toast('Guardado'); return true; }
    catch (e) { toast(e.message, 'var(--c-red)'); if ($('#falla-word')) $('#falla-word').textContent = 'No se guardó el último cambio. ' + e.message; return false; }
  });
}

// ---------- Word ----------
const cargarDocx = () => window.docx ? Promise.resolve() : new Promise((ok, mal) => { const s = document.createElement('script'); s.src = 'docx.js'; s.onload = ok; s.onerror = () => { s.remove(); mal(new Error('No se pudo cargar el generador de Word. Revisa tu conexión.')); }; document.head.append(s); });
async function integrarCarpeta(){
  const b = $('#b-word'); b.disabled = true; b.textContent = 'Integrando…';
  let falla = '';
  try {
    if (!await guardarCarpeta()) throw new Error('Corrige el dato marcado antes de generar la carpeta.');
    await traer(); // datos al momento
    await cargarDocx();
    const blob = await armarWord(), a = document.createElement('a'), listo = avance().every(x => x.ok);
    a.href = URL.createObjectURL(blob); a.download = `Carpeta NOM-035 ${(D.carpeta.datos.razon || D.config.centro).replace(/[\\/:*?"<>|]/g, '')} ${hoyISO()}${listo ? '' : ' BORRADOR'}.docx`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    toast('Carpeta generada. Está en tus descargas');
  } catch (e) { console.error(e); falla = e.message; }
  if (seccion === 'carpeta') { pintarAvance(); $('#falla-word').textContent = falla; }
}
async function armarWord(){
  const X = window.docx, d = D.carpeta.datos, cfg = D.config, NAVY = '0D2D6B', GRIS = '4C576C', ANCHO = 9640;
  const vacio = Symbol('falta'), v = t => t || vacio, nombre = t => ['Responsable de Recursos Humanos','Contacto suplente'].includes(t) ? vacio : v(t);
  const run = (t, o = {}) => t === vacio ? new X.TextRun({ text:'Por completar', highlight:'yellow', ...o }) : new X.TextRun({ text:String(t), ...o });
  // «partes» admite texto, vacio o [texto, formato]
  const P = (partes, o = {}) => new X.Paragraph({ spacing:{ after:120 }, ...o, children:(Array.isArray(partes) ? partes : [partes]).map(x => Array.isArray(x) ? run(...x) : run(x)) });
  const H1 = t => new X.Paragraph({ heading:X.HeadingLevel.HEADING_1, pageBreakBefore:true, children:[new X.TextRun(t)] });
  const H2 = t => new X.Paragraph({ heading:X.HeadingLevel.HEADING_2, keepNext:true, children:[new X.TextRun(t)] });
  const L = t => P(t, { bullet:{ level:0 }, spacing:{ after:70 } });
  const N = (l, ref) => l.map(t => P(t, { numbering:{ reference:'pasos', level:0, instance:ref }, spacing:{ after:80 } }));
  const borde = { style:X.BorderStyle.SINGLE, size:4, color:'CFD6E4' }, bordes = { top:borde, bottom:borde, left:borde, right:borde };
  const celda = (c, w, o = {}) => new X.TableCell({ width:{ size:w, type:X.WidthType.DXA }, borders:bordes, margins:{ top:70, bottom:70, left:110, right:110 }, verticalAlign:X.VerticalAlign.CENTER, columnSpan:o.span, shading:o.fondo ? { type:X.ShadingType.CLEAR, color:'auto', fill:o.fondo } : undefined,
    children:(Array.isArray(c) ? c : [c]).map(t => t instanceof X.Paragraph ? t : new X.Paragraph({ alignment:o.centro ? X.AlignmentType.CENTER : undefined, children:[run(t, { size:o.size || 18, bold:o.bold, color:o.color })] })) });
  const tabla = (pesos, cab, filas) => { const s = pesos.reduce((a, b) => a + b), w = pesos.map(p => Math.floor(ANCHO * p / s));
    return new X.Table({ width:{ size:w.reduce((a, b) => a + b), type:X.WidthType.DXA }, columnWidths:w, layout:X.TableLayoutType.FIXED, rows:[
      ...(cab ? [new X.TableRow({ tableHeader:true, cantSplit:true, children:cab.map((t, i) => celda(t, w[i], { fondo:NAVY, color:'FFFFFF', bold:true })) })] : []),
      ...filas.map(f => new X.TableRow({ cantSplit:true, height:f.alto ? { value:f.alto, rule:X.HeightRule.ATLEAST } : undefined, children:f.grupo ? [celda(f.grupo, w.reduce((a, b) => a + b), { span:w.length, fondo:'E8EDF7', bold:true, color:NAVY })] : (f.celdas || f).map((t, i) => celda(t, w[i], !cab && !f.fotos && i === 0 ? { fondo:'F2F5FB', bold:true } : {})) }))] }); };
  const aire = () => new X.Paragraph({ spacing:{ after:160 }, children:[] });
  const firma = l => { const nada = { style:X.BorderStyle.NONE, size:0, color:'FFFFFF' }, w = Math.floor(ANCHO / l.length); return new X.Table({ width:{ size:w * l.length, type:X.WidthType.DXA }, columnWidths:l.map(() => w), layout:X.TableLayoutType.FIXED, rows:[new X.TableRow({ cantSplit:true, children:l.map(([n, c]) => new X.TableCell({ width:{ size:w, type:X.WidthType.DXA }, borders:{ top:nada, bottom:nada, left:nada, right:nada }, children:[P('_______________________________', { alignment:X.AlignmentType.CENTER, spacing:{ before:900, after:40 } }), P(n, { alignment:X.AlignmentType.CENTER, spacing:{ after:20 } }), P([[c, { color:GRIS, size:18 }]], { alignment:X.AlignmentType.CENTER })] })) })] }); };

  const razon = v(d.razon), hoyT = fecha(hoyISO()), pub = !!cfg.baseUrl, estados = avance(), est = n => estados.find(x => x.num === n), txtEst = n => est(n).ok ? 'Con evidencia' : 'Por completar';
  const reales = D.casos.filter(c => !c.ejemplo), quejas = reales.filter(c => c.tipo === 'queja'), ats = reales.filter(c => c.tipo === 'evento');
  const difs = ordenados().filter(e => e.tipo === 'difusion').reverse(), integ = ordenados().filter(e => e.tipo !== 'difusion').reverse();
  const falta = t => t === 'Por completar' ? vacio : t;

  const c = [];
  // Portada
  c.push(P([['CARPETA DE CUMPLIMIENTO', { bold:true, size:26, color:'B35700' }]], { spacing:{ before:2200, after:160 } }),
    P([['NOM-035-STPS-2018', { bold:true, size:56, color:NAVY }]], { spacing:{ after:80 } }), P([['Factores de riesgo psicosocial en el trabajo: identificación, análisis y prevención', { size:28, color:GRIS }]], { spacing:{ after:700 }, border:{ bottom:{ style:X.BorderStyle.SINGLE, size:24, color:'F47920', space:16 } } }),
    P([[razon, { bold:true, size:36 }]], { spacing:{ before:400, after:100 } }), P([[v(d.domicilio), { size:22 }]]), P([['Centro de trabajo de hasta 15 trabajadores', { size:22 }]]), P([['Fecha de integración: ' + hoyT, { size:22 }]]));
  // Contenido
  c.push(H1('Contenido'), tabla([1, 6, 5], ['No.','Documento','Qué anexar'], [
    ['1','Datos del centro de trabajo y alcance','Sin anexos'], ['2','Matriz de cumplimiento','Sin anexos'], ['3','Política de prevención de riesgos psicosociales (5.1)','Política firmada'], ['4','Programa de medidas de prevención (5.4, 8.1 y 8.2)','Minutas, horarios, descripciones de puesto y constancias'],
    ['5','Mecanismo de quejas y procedimiento de actuación (8.1 b y 8.2 g)','Foto del cartel colocado'], ['6','Acontecimientos traumáticos severos (5.5)','Comprobantes de canalización'], ['7','Difusión a los trabajadores (5.7)','Constancia firmada y foto de carteles'], ['8','Eventos de integración: bitácora y fotografías (8.1 c y 8.2 d, e y f)','Fotografías adicionales'], ['9','Cuestionario de la Guía de Referencia I','Se aplica cuando ocurre un evento']]));
  // 1
  c.push(H1('1. Datos del centro de trabajo y alcance'), tabla([2, 5], null, [...Object.entries(DATOS).map(([k, t]) => [t, v(d[k])]), ['Número de trabajadores', v(d.trabajadores)], ['Responsable de recibir quejas', nombre(cfg.responsable)], ['Suplente', nombre(cfg.suplente)]]),
    H2('Obligaciones que aplican'), P('El numeral 2, inciso a), establece que los centros de trabajo con hasta quince trabajadores deben cumplir los numerales 5.1, 5.4, 5.5, 5.7, 8.1 y 8.2.'),
    H2('Obligaciones que no aplican por el tamaño del centro'), tabla([2, 6, 4], ['Numeral','Contenido','Aplica a'], [['5.2','Identificar y analizar los factores de riesgo psicosocial','De 16 a 50 trabajadores'],['5.3','Identificar los factores de riesgo y evaluar el entorno organizacional','Más de 50 trabajadores'],['5.6','Exámenes médicos y evaluaciones psicológicas','16 o más trabajadores'],['5.7 e)','Difundir los resultados de la identificación y análisis','16 o más trabajadores'],['5.8','Registros de resultados, medidas de control y exámenes','16 o más trabajadores'],['Capítulo 7','Método para identificar, analizar y evaluar','16 o más trabajadores'],['8.3 a 8.5','Programa de atención según los resultados de la evaluación','16 o más trabajadores']]));
  // 2
  c.push(H1('2. Matriz de cumplimiento'), P('Requisitos y tipo de comprobación conforme al numeral 10.2 de la norma.'), tabla([1.3, 4.3, 1.8, 3.4, 1.8], ['Numeral','Qué se verifica','Comprobación','Evidencia','Estado'], [
    ['5.1','Política por escrito que contempla la prevención de los factores de riesgo psicosocial, la prevención de la violencia laboral y la promoción de un entorno favorable; y su difusión','Documental','Apartados 3 y 7',falta(txtEst('5.1'))],
    ['5.4, 8.1 y 8.2','Medidas para prevenir los factores de riesgo, promover el entorno favorable y atender la violencia laboral','Documental o entrevista','Apartado 4. ' + est('5.4, 8.1 y 8.2').detalle,falta(txtEst('5.4, 8.1 y 8.2'))],
    ['8.1 b)','Mecanismo seguro y confidencial para recibir quejas y denuncias','Documental o entrevista','Apartado 5',falta(txtEst('8.1 b)'))],
    ['8.1 c)','Acciones que promueven el sentido de pertenencia','Documental o entrevista','Apartados 4 y 8',falta(txtEst('8.1 c)'))],
    ['5.5','Identificación y canalización de trabajadores sujetos a acontecimientos traumáticos severos','Documental','Apartado 6',falta(txtEst('5.5'))],
    ['5.7','Difusión de la política, medidas, mecanismos de queja y posibles alteraciones a la salud','Documental','Apartado 7',falta(txtEst('5.7'))]]));
  // 3
  c.push(H1('3. Política de prevención de riesgos psicosociales'), P(['Numeral 5.1. En ', [razon, { bold:true }], ', en relación con la prevención de los factores de riesgo psicosocial, la prevención de la violencia laboral y la promoción de un entorno organizacional favorable, se asumen los compromisos siguientes:']),
    ...N(['Quienes dirigen o supervisan personal aplican esta política y predican con el ejemplo.','No se tolera ningún acto de violencia laboral: acoso, hostigamiento, malos tratos ni discriminación por raza, sexo, religión, edad u otra condición.','Se aplican medidas para prevenir los factores de riesgo psicosocial y promover un entorno organizacional favorable.','Las quejas se atienden con un procedimiento justo y confidencial, que no permite represalias.','Se realizan acciones de sensibilización, información y capacitación.','El trabajo se distribuye de forma equitativa, con jornadas conforme a la Ley Federal del Trabajo.','Se reconoce el buen desempeño y se promueven la participación, la comunicación y el sentido de pertenencia.','Todos los trabajadores participan en la aplicación de esta política y pueden opinar para mejorarla.'], 1),
    H2('Responsables y recursos'), P(['El patrón provee los recursos para cumplir esta política. ', [nombre(cfg.responsable), { bold:true }], ' recibe y da seguimiento a las quejas. Si la queja involucra a esa persona, la atiende ', [nombre(cfg.suplente), { bold:true }], '.']),
    P(['Fecha de emisión: ', d.politica ? fecha(d.politica) : vacio]), firma([[v(d.representante), d.cargo || 'Representante legal o patrón']]));
  // 4
  const filas4 = []; for (const [l, [t, x]] of Object.entries(MEDIDAS)) { filas4.push({ grupo:`8.2 ${l}) ${t}` }); x.forEach(([p], i) => { const k = l + (i + 1), m = medidaDe(k), ev = eventosDe(k), evid = [m.evidencia, ...ev.map(e => `Evento: ${e.nombre} (${fecha(e.fecha)})`)].filter(Boolean);
    filas4.push([`${i + 1}) ${p}`, m.accion || vacio, evid.length ? evid : vacio, m.estado === 'pendiente' ? vacio : (m.estado === 'implementada' ? 'Implementada' : 'Programada') + (m.fecha ? (m.estado === 'implementada' ? ' desde ' : ' para ') + fecha(m.fecha) : '')]); }); }
  c.push(H1('4. Programa de medidas de prevención'), P('Numerales 5.4, 8.1 y 8.2. Acciones para prevenir los factores de riesgo psicosocial y la violencia laboral, y para promover un entorno organizacional favorable.'), tabla([3.4, 4, 2.6, 1.9], ['Requisito','Cómo se cumple','Evidencia','Estado'], filas4));
  // 5
  c.push(H1('5. Mecanismo de quejas y procedimiento de actuación'), H2('Buzón confidencial por código QR'), P('Numeral 8.1, inciso b). El trabajador escanea un código QR con su celular y presenta su queja sin instalar nada.'),
    L('Puede ser anónima. No se registran el teléfono, la ubicación ni la hora de envío; solo el día.'), L('El trabajador recibe un folio y una clave para leer la respuesta y agregar información.'), L(['La recibe ', nombre(cfg.responsable), '. Si está involucrada esa persona, el trabajador puede dirigirla a ', nombre(cfg.suplente), ', y la primera no la ve.']), L(`Plazo de primera respuesta: ${cfg.dias} días hábiles. Es un compromiso interno; la norma no fija plazo.`),
    P(['Dirección del buzón: ', pub ? cfg.baseUrl + '/quejas' : vacio]),
    H2('Procedimiento de actuación y seguimiento'), P('Numeral 8.2, inciso g), subinciso 2.'), ...N(['Recepción. La queja llega a la bandeja del responsable o del suplente con un folio.','Riesgo inmediato. Si alguien corre peligro, se llama al 911 y se separa a las personas involucradas.','Primera respuesta. Se contesta al trabajador dentro del plazo y se piden los datos que falten.','Revisión. Se escucha a las partes por separado, con respeto y sin revelar quién presentó la queja.','Medidas. Se definen acciones, responsables y fechas. No se permiten represalias.','Canalización. Si hay afectación a la salud, se orienta al trabajador para recibir atención.','Cierre. Se registra lo que se hizo y se informa al trabajador.','Seguimiento. Se verifica después del cierre que la conducta no se repita.'], 2),
    P('El acoso y el hostigamiento sexual no son materia de esta norma. Si se reportan, se atienden conforme al protocolo previsto en el artículo 132, fracción XXXI, de la Ley Federal del Trabajo.'),
    H2('Registro de quejas'), tabla([3, 2], null, [['Quejas recibidas', quejas.length], ['En atención', quejas.filter(x => x.estado !== 'cerrado').length], ['Cerradas con acción registrada', quejas.filter(x => x.estado === 'cerrado').length]].map(f => [f[0], String(f[1])])), aire(),
    P(`Registro del ${D.rol === 'suplente' ? 'suplente' : 'responsable'} al ${hoyT}. Se presentan solo totales porque, en un equipo pequeño, el detalle permitiría identificar a las personas. Los asuntos de cada receptor se conservan por separado.`));
  // 6
  c.push(H1('6. Acontecimientos traumáticos severos'), P('Numeral 5.5. Son los que ocurren durante o con motivo del trabajo y causan la muerte o representan un peligro real para la integridad física de una o varias personas: accidentes graves o mortales, asaltos con violencia, secuestros y homicidios, entre otros.'), H2('Identificación y canalización'),
    ...N(['Atender la emergencia: llamar al 911 y dar primeros auxilios.','Recibir el aviso por el código QR o por escrito, con fecha de elaboración, nombre del trabajador que lo elabora, fecha de ocurrencia y descripción (numeral 6.5).','Identificar a todas las personas que lo vivieron o lo presenciaron.','Aplicar el cuestionario de la Guía de Referencia I (apartado 9).','Canalizar a quien requiera atención al IMSS, a una institución privada o al médico del centro de trabajo o de la empresa.','Registrar la canalización y conservar el comprobante.'], 3),
    P(['Dirección para reportar: ', pub ? cfg.baseUrl + '/evento' : vacio]), H2('Registro de acontecimientos'),
    ...(ats.length ? [tabla([1.6, 1.6, 2.2, 2.4, 1.8], ['Folio','Ocurrió el','Acontecimiento','Atención','Estado'], ats.map(x => [x.folio, fecha(x.datos.fechaEvento), EVEN[x.datos.evento], x.canalizacion ? `${INST[x.canalizacion.institucion]}, ${fecha(x.canalizacion.fecha)}` : x.resultado && !x.resultado.valoracion ? 'No requirió valoración clínica' : vacio, EST[x.estado][0]])), aire(), P('Los nombres y las respuestas del cuestionario son datos personales sensibles. Están en expedientes separados y se muestran solo a la autoridad que los solicite.')] : [P(`Al ${hoyT} no hay acontecimientos en el registro del ${D.rol === 'suplente' ? 'suplente' : 'responsable'}.`)]));
  // 7
  c.push(H1('7. Difusión a los trabajadores'), H2('Registro de difusión'), ...(difs.length ? [tabla([1.5, 3, 5, 1.5], ['Fecha','Actividad','Temas informados (5.7)','Asistentes'], difs.map(e => [fecha(e.fecha), e.nombre, e.temas.map(t => `${t}) ${TEMAS_57[t]}`), String(e.asistentes)]))] : [P(['Pláticas, folletos o carteles: ', vacio])]),
    H2('Información para los trabajadores'), P([['Qué son los factores de riesgo psicosocial. ', { bold:true }], 'Situaciones del trabajo que pueden afectar la salud: cargas excesivas, falta de control sobre las tareas, jornadas superiores a las legales, rotación de turnos sin descanso, interferencia con la vida familiar, liderazgo y relaciones negativas, y violencia laboral.']),
    P([['Posibles alteraciones a la salud. ', { bold:true }], 'Trastornos de ansiedad, trastornos no orgánicos del ciclo sueño-vigilia, y trastornos de estrés grave y de adaptación (numeral 4.7). Si notas insomnio, nerviosismo constante o irritabilidad, pide apoyo.']),
    P([['Qué es la violencia laboral. ', { bold:true }], 'Actos de acoso, hostigamiento o malos tratos que pueden dañar la integridad o la salud del trabajador (numeral 4.12).']), P([['Qué hacer. ', { bold:true }], 'Escanea el código QR del buzón para presentar una queja, con o sin tu nombre. Si viviste un hecho grave, usa el código de eventos traumáticos.']), P([['Qué hace el centro de trabajo. ', { bold:true }], 'Aplica la política del apartado 3 y las medidas del apartado 4, y da seguimiento a cada queja con el procedimiento del apartado 5.']),
    new X.Paragraph({ heading:X.HeadingLevel.HEADING_2, pageBreakBefore:true, children:[new X.TextRun('Constancia de difusión')] }), P('Recibí información sobre la política de prevención de riesgos psicosociales, las medidas de prevención y contra la violencia laboral, la forma de presentar quejas y las posibles alteraciones a la salud.'),
    tabla([.6, 4, 2.6, 1.8, 2.6], ['No.','Nombre','Puesto','Fecha','Firma'], Array.from({ length:Math.min(15, Number(d.trabajadores) || 15) }, (_, i) => ({ alto:560, celdas:[String(i + 1), '', '', '', ''] }))));
  // 8
  c.push(H1('8. Eventos de integración'), P('Bitácora de actividades que promueven el sentido de pertenencia y el apoyo social (numerales 8.1 c y 8.2 d, e y f).'));
  const fotos = async e => { const r = []; for (const [i, f] of e.fotos.entries()) { const x = await fetch(urlFoto(f)); if (!x.ok) throw new Error(`No se pudo leer una foto de «${e.nombre}».`); const g = await reducir(await x.blob(), 1100), k = Math.min(295 / g.ancho, 230 / g.alto); r.push(new X.Paragraph({ alignment:X.AlignmentType.CENTER, children:[new X.ImageRun({ type:'jpg', data:await g.blob.arrayBuffer(), transformation:{ width:Math.round(g.ancho * k), height:Math.round(g.alto * k) }, altText:{ name:`Foto ${i + 1}`, title:e.nombre, description:`Foto ${i + 1} de ${e.nombre}` } })] })); }
    const f2 = []; for (let i = 0; i < r.length; i += 2) f2.push(r.slice(i, i + 2)); if (f2.length && f2.at(-1).length === 1) f2.at(-1).push(''); return f2; };
  if (!integ.length) c.push(P(['Eventos realizados: ', vacio]));
  for (const e of [...integ, ...difs]) { if (e === difs[0]) c.push(P([['Evidencia de las actividades de difusión', { bold:true, size:26, color:NAVY }]], { spacing:{ before:400, after:120 }, keepNext:true }));
    c.push(H2(`${fecha(e.fecha)} · ${e.nombre}`), tabla([2, 6], null, [['Tipo', TIPOS_EVENTO[e.tipo][0]], ['Numeral', e.tipo === 'difusion' ? '5.7 ' + e.temas.map(t => t + ')').join(', ') : ['8.1 c)', ...TIPOS_EVENTO[e.tipo][1].map(numeralDe)].join(', ')], ...(e.lugar ? [['Lugar', e.lugar]] : []), ...(e.organiza ? [['Organizó', e.organiza]] : []), ['Participaron', e.asistentes + (e.asistentes === 1 ? ' persona' : ' personas') + (e.participantes ? ': ' + e.participantes : '')], ['Qué se hizo', e.descripcion.split(/\n+/)], ...e.bitacora.map(b => ['Nota del ' + fecha(b.fecha), b.texto.split(/\n+/)])]), aire());
    const f = await fotos(e); if (f.length) c.push(tabla([1, 1], null, f.map(x => ({ celdas:x, fotos:true }))), aire()); }
  // 9
  const si = l => l.map((p, i) => [`${i + 1}. ${p}`, '', '']), tg = l => tabla([8, 1, 1], ['Pregunta','Sí','No'], si(l));
  c.push(H1('9. Cuestionario de la Guía de Referencia I'), P('Formato para identificar a los trabajadores que requieren valoración clínica. Se aplica a cada persona que vivió o presenció el acontecimiento.'), tabla([2, 5], null, [['Nombre',''],['Fecha de aplicación',''],['Acontecimiento y fecha','']]),
    H2('I. Acontecimiento traumático severo'), P('¿Ha presenciado o sufrido alguna vez, durante o con motivo del trabajo un acontecimiento como los siguientes?'), tg(['Accidente que tenga como consecuencia la muerte, la pérdida de un miembro o una lesión grave','Asaltos','Actos violentos que derivaron en lesiones graves','Secuestro','Amenazas','Cualquier otro que ponga en riesgo su vida o salud, y/o la de otras personas']),
    H2('II. Recuerdos persistentes sobre el acontecimiento (último mes)'), tg(PREGUNTAS.ii[1]), H2('III. Esfuerzo por evitar circunstancias parecidas o asociadas (último mes)'), tg(PREGUNTAS.iii[1]), H2('IV. Afectación (último mes)'), tg(PREGUNTAS.iv[1]),
    H2('Criterio'), P('Si todas las respuestas de la sección I son «No», no se contestan las demás. Si alguna es «Sí», requiere atención clínica con cualquiera de estos resultados:'), L('Una o más respuestas «Sí» en la sección II.'), L('Tres o más respuestas «Sí» en la sección III.'), L('Dos o más respuestas «Sí» en la sección IV.'), firma([['Trabajador','Nombre y firma'],['Quien aplica','Nombre y firma']]));

  const est1 = (size, color, antes, despues) => ({ run:{ size, bold:true, color, font:'Calibri' }, paragraph:{ spacing:{ before:antes, after:despues } } });
  return X.Packer.toBlob(new X.Document({ creator:cfg.centro, title:'Carpeta de cumplimiento NOM-035-STPS-2018', description:'', styles:{ default:{ document:{ run:{ font:'Calibri', size:22, language:{ value:'es-MX' } } }, heading1:est1(34, NAVY, 0, 200), heading2:est1(25, NAVY, 280, 110) } },
    numbering:{ config:[{ reference:'pasos', levels:[{ level:0, format:X.LevelFormat.DECIMAL, text:'%1.', alignment:X.AlignmentType.START, style:{ paragraph:{ indent:{ left:460, hanging:360 } } } }] }] },
    sections:[{ properties:{ titlePage:true, page:{ size:{ width:12240, height:15840 }, margin:{ top:1300, bottom:1100, left:1300, right:1300 } } },
      headers:{ first:new X.Header({ children:[new X.Paragraph('')] }), default:new X.Header({ children:[P([[d.razon || cfg.centro, { size:17, bold:true, color:NAVY }], ['   ·   Carpeta de cumplimiento NOM-035-STPS-2018', { size:17, color:GRIS }]])] }) },
      footers:{ first:new X.Footer({ children:[new X.Paragraph('')] }), default:new X.Footer({ children:[new X.Paragraph({ alignment:X.AlignmentType.RIGHT, children:[new X.TextRun({ size:17, color:GRIS, children:['Página ', X.PageNumber.CURRENT, ' de ', X.PageNumber.TOTAL_PAGES] })] })] }) }, children:c }] }));
}
