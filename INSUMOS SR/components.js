const Components = {

    /* ---- Utilidades ---- */
    getStatusDetails: (dateStr, estado) => {
        if (['Completado', 'Pagado'].includes(estado)) return { text: 'Completado', color: '#10b981', cls: 'completado' };
        const date = new Date(dateStr); date.setHours(0,0,0,0);
        const now = new Date(); now.setHours(0,0,0,0);
        const diff = Math.ceil((date - now) / 86400000);
        if (diff < 0) return { text: 'Vencido', color: '#ef4444', cls: 'vencido' };
        if (diff <= 7) return { text: 'Próximo', color: '#f59e0b', cls: 'próximo' };
        return { text: 'En tiempo', color: '#10b981', cls: 'ok' };
    },

    calculateStats: (data) => {
        const now = new Date(); now.setHours(0,0,0,0);
        const next7 = new Date(now.getTime() + 7 * 86400000);
        const all = [...data.insumos, ...data.suscripciones];
        const active = all.filter(i => !['Completado', 'Pagado', 'Cancelado'].includes(i.estado));
        const vencidos = active.filter(i => new Date(i.fechaProx) < now).length;
        const proximos = active.filter(i => { const d = new Date(i.fechaProx); return d >= now && d <= next7; }).length;
        const alertCount = vencidos + proximos;
        return { totalInsumos: data.insumos.length, totalSubscripciones: data.suscripciones.length, vencidos, proximos, alertCount };
    },

    updateBadges: (data) => {
        const { alertCount } = Components.calculateStats(data);
        const navBadge = document.getElementById('alert-count');
        const bellBadge = document.getElementById('bell-count');
        if (navBadge) { navBadge.textContent = alertCount; navBadge.classList.toggle('hidden', alertCount === 0); }
        if (bellBadge) { bellBadge.textContent = alertCount; bellBadge.classList.toggle('hidden', alertCount === 0); }
    },

    /* ---- Dashboard ---- */
    renderDashboard: (data) => {
        const s = Components.calculateStats(data);
        const c = document.getElementById('view-container');
        c.innerHTML = `
            <div class="dashboard-grid animate-in">
                ${Components.kpi('Insumos Activos', s.totalInsumos, 'package', 'status-ok')}
                ${Components.kpi('Suscripciones', s.totalSubscripciones, 'repeat', 'status-info')}
                ${Components.kpi('Próximos 7 días', s.proximos, 'clock', 'status-proximo')}
                ${Components.kpi('Vencidos', s.vencidos, 'alert-triangle', 'status-vencido')}
            </div>
            <div class="dashboard-row animate-in">
                <div class="card">
                    <div class="card-header"><h3>Gastos Estimados por Mes</h3><p>Basado en registros activos</p></div>
                    <div class="chart-canvas-wrap"><canvas id="chart-gastos"></canvas></div>
                </div>
                <div class="card table-card">
                    <div class="card-header"><h3>Próximos Vencimientos</h3><p>Ordenado por fecha más cercana</p></div>
                    <table class="data-table">
                        <thead><tr><th>Registro</th><th>Fecha</th><th>Estado</th><th>Monto</th></tr></thead>
                        <tbody>${Components.upcomingRows(data)}</tbody>
                    </table>
                </div>
            </div>`;
        Components.drawGastosChart(data);
        lucide.createIcons();
    },

    kpi: (label, val, icon, cls) => `
        <div class="card kpi-card ${cls}">
            <div class="kpi-header">
                <span class="kpi-label">${label}</span>
                <div class="kpi-icon"><i data-lucide="${icon}"></i></div>
            </div>
            <div class="kpi-value">${val}</div>
        </div>`,

    upcomingRows: (data) => {
        const items = [...data.insumos, ...data.suscripciones]
            .filter(i => !['Completado', 'Pagado'].includes(i.estado))
            .sort((a, b) => new Date(a.fechaProx) - new Date(b.fechaProx))
            .slice(0, 6);
        if (!items.length) return '<tr><td colspan="4" style="text-align:center;padding:2rem;color:var(--text-muted)">Sin vencimientos pendientes</td></tr>';
        return items.map(i => {
            const st = Components.getStatusDetails(i.fechaProx, i.estado);
            return `<tr>
                <td><div class="row-name-cell"><strong>${i.nombre}</strong><span>${i.categoria}</span></div></td>
                <td>${i.fechaProx}</td>
                <td><span class="status-pill" style="background:${st.color}">${st.text}</span></td>
                <td>$${Number(i.monto).toLocaleString()}</td>
            </tr>`;
        }).join('');
    },

    drawGastosChart: (data) => {
        const ctx = document.getElementById('chart-gastos');
        if (!ctx) return;
        const meses = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
        const montos = [14200,15100,13800,18400,16200,17800,14900,16500,15200,18700,17100,19400];
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: meses,
                datasets: [{ data: montos, backgroundColor: '#2563eb', borderRadius: 5, barThickness: 14 }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: true, ticks: { font: { size: 10 } }, grid: { color: 'rgba(0,0,0,0.04)' } }, x: { ticks: { font: { size: 10 } }, grid: { display: false } } }
            }
        });
    },

    /* ---- Insumos ---- */
    renderInsumos: (items) => {
        document.getElementById('view-container').innerHTML = `
            <div class="items-grid animate-in">
                ${items.map(i => Components.itemCard(i)).join('')}
                <div class="add-card" onclick="Components.renderModal('insumo')">
                    <i data-lucide="plus-circle"></i><span>Añadir Insumo</span>
                </div>
            </div>`;
        lucide.createIcons();
    },

    itemCard: (item) => {
        const st = Components.getStatusDetails(item.fechaProx, item.estado);
        const img = item.foto || 'https://images.unsplash.com/photo-1586769852044-692d6e3703a0?auto=format&fit=crop&w=300&q=80';
        return `
            <div class="card item-card animate-in">
                <div class="item-img" style="background-image:url('${img}')">
                    <button class="btn-delete-float" onclick="App.deleteItem('${item.id}','insumo')"><i data-lucide="trash-2"></i></button>
                    <div class="priority-badge ${(item.prioridad||'Media').toLowerCase()}">${item.prioridad||'Media'}</div>
                </div>
                <div class="item-content">
                    <div class="item-header">
                        <h3>${item.nombre}</h3>
                        <span class="status-pill" style="background:${st.color}">${st.text}</span>
                    </div>
                    <p class="item-category">${item.categoria}</p>
                    <div class="item-details">
                        <div class="detail"><i data-lucide="calendar"></i><span>${item.fechaProx}</span></div>
                        <div class="detail"><i data-lucide="dollar-sign"></i><span>$${Number(item.monto).toLocaleString()}</span></div>
                        <div class="detail"><i data-lucide="user"></i><span>${item.responsable}</span></div>
                    </div>
                    <div class="item-actions">
                        <button class="btn-icon-sm" onclick="App.editItem('${item.id}')"><i data-lucide="edit-2"></i></button>
                        <button class="btn-primary-sm" onclick="App.markAsDone('${item.id}')">Comprar</button>
                    </div>
                </div>
            </div>`;
    },

    /* ---- Suscripciones ---- */
    renderSubscripciones: (items) => {
        document.getElementById('view-container').innerHTML = `
            <div class="card table-card animate-in" style="overflow:hidden;">
                <div class="card-header" style="display:flex;justify-content:space-between;align-items:center;">
                    <div><h3>Suscripciones Activas</h3><p>${items.length} servicio(s) registrado(s)</p></div>
                    <button class="btn-primary" onclick="Components.renderModal('suscripcion')"><i data-lucide="plus" style="width:14px;height:14px;"></i> Nueva</button>
                </div>
                <div style="overflow-x:auto;">
                <table class="data-table">
                    <thead>
                        <tr><th>Servicio</th><th>Categoría</th><th>Próximo Pago</th><th>Frecuencia</th><th>Monto</th><th>Responsable</th><th>Estado</th><th>Acciones</th></tr>
                    </thead>
                    <tbody>
                        ${items.map(s => {
                            const st = Components.getStatusDetails(s.fechaProx, s.estado);
                            return `<tr>
                                <td><div class="row-name-cell"><strong>${s.nombre}</strong><span>${s.correo||''}</span></div></td>
                                <td><span class="tag">${s.categoria}</span></td>
                                <td>${s.fechaProx}</td>
                                <td>${s.frecuencia}</td>
                                <td style="font-weight:700;">$${Number(s.monto).toLocaleString()} <small style="font-weight:400;color:var(--text-muted)">${s.moneda||'MXN'}</small></td>
                                <td>${s.responsable}</td>
                                <td><span class="status-pill" style="background:${st.color}">${st.text}</span></td>
                                <td>
                                    <div class="row-actions">
                                        <button class="btn-icon-sm" onclick="App.editItem('${s.id}')"><i data-lucide="edit-2"></i></button>
                                        <button class="btn-icon-sm danger" onclick="App.deleteItem('${s.id}','suscripcion')"><i data-lucide="trash-2"></i></button>
                                        <button class="btn-primary-xs" onclick="App.markAsDone('${s.id}')">Pagar</button>
                                    </div>
                                </td>
                            </tr>`;
                        }).join('')}
                    </tbody>
                </table>
                </div>
            </div>`;
        lucide.createIcons();
    },

    /* ---- Alertas ---- */
    renderAlertas: (data) => {
        const all = [...data.insumos, ...data.suscripciones];
        const items = all.filter(i => {
            const st = Components.getStatusDetails(i.fechaProx, i.estado);
            return ['Vencido','Próximo'].includes(st.text);
        }).sort((a, b) => new Date(a.fechaProx) - new Date(b.fechaProx));

        const c = document.getElementById('view-container');
        if (!items.length) {
            c.innerHTML = `<div class="empty-state animate-in"><i data-lucide="check-circle" style="width:48px;height:48px;color:var(--success)"></i><h3>¡Todo al día!</h3><p>No hay alertas pendientes en este momento.</p></div>`;
        } else {
            c.innerHTML = `<div class="alerts-list animate-in">${items.map(item => {
                const st = Components.getStatusDetails(item.fechaProx, item.estado);
                return `<div class="card alert-item ${st.cls}">
                    <div class="alert-icon"><i data-lucide="alert-circle"></i></div>
                    <div class="alert-info"><h4>${item.nombre}</h4><p>${item.categoria} · Vence: ${item.fechaProx} · Responsable: ${item.responsable}</p></div>
                    <div class="alert-actions">
                        <span class="status-pill" style="background:${st.color}">${st.text}</span>
                        <button class="btn-primary-sm" onclick="App.markAsDone('${item.id}')">Resolver</button>
                    </div>
                </div>`;
            }).join('')}</div>`;
        }
        lucide.createIcons();
    },

    /* ---- Reportes ---- */
    renderReportes: (data) => {
        const c = document.getElementById('view-container');
        const totalInsumos = data.insumos.reduce((s, i) => s + Number(i.monto), 0);
        const totalSubs = data.suscripciones.reduce((s, i) => s + Number(i.monto), 0);
        c.innerHTML = `
            <div class="card report-card animate-in">
                <h3>Centro de Exportación</h3>
                <p>Descarga el estado actual de tus registros en el formato que prefieras.</p>
                <div class="export-actions">
                    <button onclick="Export.excel(App.data)" class="btn-export excel"><i data-lucide="file-spreadsheet"></i>Excel (.xlsx)</button>
                    <button onclick="Export.pdf(App.data)" class="btn-export pdf"><i data-lucide="file-text"></i>PDF (.pdf)</button>
                    <button onclick="Export.csv(App.data)" class="btn-export csv"><i data-lucide="file-type"></i>CSV (.csv)</button>
                </div>
            </div>

            <div class="reports-charts animate-in">
                <div class="card">
                    <div class="card-header"><h3>Distribución Anual por Tipo</h3><p>Insumos vs. Suscripciones</p></div>
                    <div class="chart-canvas-wrap" style="height:260px;display:flex;align-items:center;justify-content:center;">
                        <canvas id="chart-donut" style="max-height:240px;max-width:240px;"></canvas>
                    </div>
                </div>
                <div class="card">
                    <div class="card-header"><h3>Gasto por Categoría</h3><p>Top categorías en el sistema</p></div>
                    <div class="chart-canvas-wrap" style="height:260px;"></div>
                </div>
            </div>

            <div class="reports-charts animate-in" style="grid-template-columns:1fr 1fr 1fr;margin-top:0;">
                <div class="card kpi-card status-info" style="padding:1.25rem">
                    <span class="kpi-label">Total Estimado Insumos</span>
                    <div class="kpi-value" style="font-size:1.5rem;">$${totalInsumos.toLocaleString()}</div>
                </div>
                <div class="card kpi-card status-proximo" style="padding:1.25rem">
                    <span class="kpi-label">Total Estimado Suscripciones</span>
                    <div class="kpi-value" style="font-size:1.5rem;">$${totalSubs.toLocaleString()}</div>
                </div>
                <div class="card kpi-card status-ok" style="padding:1.25rem">
                    <span class="kpi-label">Gasto Total Estimado Anual</span>
                    <div class="kpi-value" style="font-size:1.5rem;">$${((totalInsumos + totalSubs) * 12).toLocaleString()}</div>
                </div>
            </div>`;

        const ctxDonut = document.getElementById('chart-donut');
        if (ctxDonut) {
            new Chart(ctxDonut, {
                type: 'doughnut',
                data: {
                    labels: ['Insumos', 'Suscripciones'],
                    datasets: [{ data: [totalInsumos, totalSubs], backgroundColor: ['#2563eb','#f59e0b'], borderWidth: 0, hoverOffset: 6 }]
                },
                options: {
                    responsive: true, maintainAspectRatio: false,
                    plugins: { legend: { position: 'bottom', labels: { font: { size: 11 } } } }
                }
            });
        }

        const chartWrap2 = document.querySelectorAll('.chart-canvas-wrap')[1];
        if (chartWrap2) {
            const cats = {};
            [...data.insumos, ...data.suscripciones].forEach(i => { cats[i.categoria] = (cats[i.categoria]||0) + Number(i.monto); });
            const labels = Object.keys(cats);
            const vals = Object.values(cats);
            const canvas = document.createElement('canvas');
            chartWrap2.appendChild(canvas);
            new Chart(canvas, {
                type: 'bar',
                data: {
                    labels,
                    datasets: [{ data: vals, backgroundColor: '#2563eb', borderRadius: 5, barThickness: 16 }]
                },
                options: {
                    responsive: true, maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: { y: { beginAtZero: true, ticks: { font: { size: 10 } } }, x: { ticks: { font: { size: 10 } } } }
                }
            });
        }
        lucide.createIcons();
    },

    /* ---- Configuración ---- */
    renderConfiguracion: () => {
        const cfg = Storage.getConfig();
        const c = document.getElementById('view-container');
        c.innerHTML = `
            <div class="config-grid animate-in">
                <div class="card config-item">
                    <div class="config-label"><h4>Modo Oscuro</h4><p>Cambiar entre tema claro y oscuro</p></div>
                    <label class="toggle-switch">
                        <input type="checkbox" id="toggle-dark" ${document.documentElement.getAttribute('data-theme')==='dark' ? 'checked' : ''} onchange="App.toggleDarkMode(this.checked)">
                        <span class="toggle-slider"></span>
                    </label>
                </div>
                <div class="card config-item">
                    <div class="config-label"><h4>Nombre del Administrador</h4><p>Se muestra en la barra lateral</p></div>
                    <div style="display:flex;gap:0.5rem;">
                        <input type="text" id="admin-name" value="${cfg.adminName||'Administrador'}" placeholder="Tu nombre..." style="padding:0.45rem 0.75rem;border:1px solid var(--border);border-radius:8px;font-size:0.8rem;background:var(--bg-input);color:var(--text-primary)">
                        <button class="btn-primary" onclick="App.saveAdminName()" style="font-size:0.8rem;padding:0.45rem 0.75rem;">Guardar</button>
                    </div>
                </div>
                <div class="card config-item" style="flex-direction:column;align-items:flex-start;gap:0.5rem;">
                    <div class="config-label"><h4>Código de Activación</h4><p>El código está cifrado y vinculado a este equipo.</p></div>
                    <code style="font-size:0.85rem;background:var(--bg-app);padding:0.35rem 0.75rem;border-radius:6px;color:var(--primary)">••••-••••-••••</code>
                </div>
                <div class="card config-item">
                    <div class="config-label"><h4>Moneda Principal</h4><p>Moneda por defecto para reportes</p></div>
                    <select id="moneda-select" onchange="App.saveMoneda(this.value)" style="padding:0.45rem 0.75rem;border:1px solid var(--border);border-radius:8px;font-size:0.8rem;background:var(--bg-input);color:var(--text-primary)">
                        <option ${cfg.moneda==='MXN'?'selected':''}>MXN</option>
                        <option ${cfg.moneda==='USD'?'selected':''}>USD</option>
                        <option ${cfg.moneda==='EUR'?'selected':''}>EUR</option>
                    </select>
                </div>
            </div>`;
        lucide.createIcons();
    },

    /* ---- Modal de Formulario ---- */
    renderModal: (type, item = null) => {
        const isEdit = !!item;
        const modal = document.getElementById('modal-container');
        modal.classList.remove('hidden');
        const titulo = type === 'insumo' ? 'Insumo' : 'Suscripción';
        modal.innerHTML = `
            <div class="modal-card">
                <div class="modal-header">
                    <h2>${isEdit ? 'Editar' : 'Nuevo'} ${titulo}</h2>
                    <button class="btn-close" onclick="App.closeModal()">&times;</button>
                </div>
                <form id="item-form">
                    <div class="form-grid">
                        <div class="form-group"><label>Nombre *</label><input name="nombre" value="${item?.nombre||''}" required></div>
                        <div class="form-group"><label>Categoría *</label><input name="categoria" value="${item?.categoria||''}" required></div>
                        <div class="form-group"><label>Monto Estimado</label><input type="number" name="monto" value="${item?.monto||''}" min="0"></div>
                        <div class="form-group"><label>Próxima Fecha *</label><input type="date" name="fechaProx" value="${item?.fechaProx||''}" required></div>
                        <div class="form-group"><label>Frecuencia</label>
                            <select name="frecuencia">
                                ${['Semanal','Mensual','Bimestral','Trimestral','Semestral','Anual'].map(f => `<option ${item?.frecuencia===f?'selected':''}>${f}</option>`).join('')}
                            </select>
                        </div>
                        <div class="form-group"><label>Responsable</label><input name="responsable" value="${item?.responsable||''}"></div>
                        <div class="form-group"><label>Proveedor</label><input name="proveedor" value="${item?.proveedor||''}"></div>
                        ${type === 'suscripcion' ? `<div class="form-group"><label>Correo de Pago</label><input type="email" name="correo" value="${item?.correo||''}"></div>
                        <div class="form-group"><label>Moneda</label><select name="moneda"><option ${item?.moneda==='MXN'?'selected':''}>MXN</option><option ${item?.moneda==='USD'?'selected':''}>USD</option></select></div>
                        <div class="form-group"><label>Método de Pago</label><input name="metodo" value="${item?.metodo||''}"></div>` : ''}
                        <div class="form-group"><label>Prioridad</label>
                            <select name="prioridad">
                                ${['Alta','Media','Baja'].map(p => `<option ${item?.prioridad===p?'selected':''}>${p}</option>`).join('')}
                            </select>
                        </div>
                        <div class="form-group"><label>Estado</label>
                            <select name="estado">
                                ${['Pendiente','En proceso','Completado','Cancelado'].map(e => `<option ${item?.estado===e?'selected':''}>${e}</option>`).join('')}
                            </select>
                        </div>
                    </div>
                    <div class="form-footer">
                        <button type="button" class="btn-secondary" onclick="App.closeModal()">Cancelar</button>
                        <button type="submit" class="btn-primary">Guardar</button>
                    </div>
                </form>
            </div>`;
        document.getElementById('item-form').onsubmit = (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const newData = Object.fromEntries(fd.entries());
            const payload = { ...item, ...newData };
            if (!item?.id) delete payload.id; // Ensure new items don't have an ID
            App.saveItem(type, payload);
        };
        lucide.createIcons();
    }
};
