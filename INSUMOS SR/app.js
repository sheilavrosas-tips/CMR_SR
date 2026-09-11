const App = {
    data: null,
    currentView: 'dashboard',

    init: async () => {
        App.data = await Storage.getData();
        App.applyTheme();
        App.applyAdminName();
        App.bindActivation();
        App.checkActivation();
        App.bindNavigation();
        App.renderCurrentView();
        lucide.createIcons();

        document.getElementById('btn-add-any').addEventListener('click', () => {
            const type = App.currentView === 'subscripciones' ? 'suscripcion' : 'insumo';
            Components.renderModal(type);
        });
    },

    checkActivation: () => {
        if (Storage.isActivated()) {
            document.getElementById('activation-screen').classList.add('hidden');
            document.getElementById('app-container').classList.remove('hidden');
        }
    },

    bindActivation: () => {
        const form = document.getElementById('activation-form');
        if (!form) return;
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const err = document.getElementById('activation-error');
            if (err) err.classList.add('hidden');

            const serial = document.getElementById('serial-number').value.trim();
            const success = await Storage.activate(serial);
            
            if (success) {
                App.checkActivation();
                App.renderCurrentView();
            } else {
                if (err) err.classList.remove('hidden');
            }
        });
    },

    bindNavigation: () => {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                App.setView(item.getAttribute('data-view'));
            });
        });
    },

    setView: (view) => {
        App.currentView = view;
        document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
        const el = document.querySelector(`[data-view="${view}"]`);
        if (el) el.classList.add('active');

        const titles = {
            dashboard: ['Dashboard Ejecutivo', 'Resumen de compras y suscripciones'],
            insumos: ['Gestión de Insumos', 'Control de materiales y suministros'],
            subscripciones: ['Control de Suscripciones', 'Servicios y pagos recurrentes'],
            calendario: ['Calendario', 'Vista de vencimientos por fecha'],
            alertas: ['Alertas y Pendientes', 'Registros que requieren atención'],
            historial: ['Historial', 'Compras y pagos realizados'],
            reportes: ['Reportes y Estadísticas', 'Análisis visual del gasto'],
            configuracion: ['Configuración', 'Ajustes del sistema']
        };
        const [title, subtitle] = titles[view] || ['Dashboard', ''];
        document.getElementById('view-title').innerText = title;
        document.getElementById('view-subtitle').innerText = subtitle;
        App.renderCurrentView();
    },

    renderCurrentView: () => {
        const c = document.getElementById('view-container');
        if (!c) return;
        c.innerHTML = '';
        Components.updateBadges(App.data);

        switch (App.currentView) {
            case 'dashboard': Components.renderDashboard(App.data); break;
            case 'insumos': Components.renderInsumos(App.data.insumos); break;
            case 'subscripciones': Components.renderSubscripciones(App.data.suscripciones); break;
            case 'alertas': Components.renderAlertas(App.data); break;
            case 'reportes': Components.renderReportes(App.data); break;
            case 'configuracion': Components.renderConfiguracion(); break;
            default:
                c.innerHTML = `<div class="empty-state animate-in"><i data-lucide="construction" style="width:40px;height:40px"></i><h3>En construcción</h3><p>Esta sección estará disponible próximamente.</p></div>`;
                lucide.createIcons();
        }
    },

    markAsDone: async (id) => {
        let isInsumo = App.data.insumos.find(i => String(i.id) === String(id));
        let item = isInsumo || App.data.suscripciones.find(s => String(s.id) === String(id));
        if (!item) return;

        const tipoItem = isInsumo ? 'Insumo' : 'Suscripcion';
        
        const historialRecord = {
            nombreItem: item.nombre,
            tipoItem: tipoItem,
            fecha: new Date().toISOString().split('T')[0],
            monto: item.monto,
            montoReal: item.monto,
            responsable: item.responsable
        };

        if (isInsumo) historialRecord.insumo = { idInsumo: item.id };
        else historialRecord.suscripcion = { idSuscripcion: item.id };

        await Storage.saveHistorial(historialRecord);

        item.fechaUltima = new Date().toISOString().split('T')[0];
        item.fechaProx = App.calculateNextDate(item.fechaProx, item.frecuencia);
        item.estado = 'Completado';

        if (isInsumo) {
            await Storage.saveInsumo({ ...item, idInsumo: item.id });
        } else {
            await Storage.saveSuscripcion({ ...item, idSuscripcion: item.id });
        }

        // Recargar datos actualizados
        App.data = await Storage.getData();
        App.renderCurrentView();
    },

    deleteItem: async (id, type) => {
        if (!confirm(`¿Deseas eliminar este registro permanentemente?`)) return;
        if (type === 'insumo') {
            await Storage.deleteInsumo(id);
        } else {
            await Storage.deleteSuscripcion(id);
        }
        App.data = await Storage.getData();
        App.renderCurrentView();
    },

    editItem: (id) => {
        const isInsumo = App.data.insumos.find(i => String(i.id) === String(id));
        const item = isInsumo || App.data.suscripciones.find(s => String(s.id) === String(id));
        Components.renderModal(isInsumo ? 'insumo' : 'suscripcion', item);
    },

    closeModal: () => {
        const modal = document.getElementById('modal-container');
        if (modal) modal.classList.add('hidden');
    },

    saveItem: async (type, item) => {
        // Renombrar 'id' para el backend, Storage se encarga de enviarlo en el body y URL
        if (type === 'insumo') {
            await Storage.saveInsumo({ ...item, idInsumo: item.id });
        } else {
            await Storage.saveSuscripcion({ ...item, idSuscripcion: item.id });
        }
        
        App.data = await Storage.getData();
        App.closeModal();
        App.renderCurrentView();
    },

    calculateNextDate: (current, freq) => {
        const d = new Date(current);
        const map = { 'Semanal': [7,'d'], 'Mensual': [1,'m'], 'Bimestral': [2,'m'], 'Trimestral': [3,'m'], 'Semestral': [6,'m'], 'Anual': [12,'m'] };
        const [n, unit] = map[freq] || [1, 'm'];
        if (unit === 'd') d.setDate(d.getDate() + n);
        else d.setMonth(d.getMonth() + n);
        return d.toISOString().split('T')[0];
    },

    toggleDarkMode: (isDark) => {
        document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
        const cfg = Storage.getConfig();
        cfg.darkMode = isDark;
        Storage.saveConfig(cfg);
    },

    applyTheme: () => {
        const cfg = Storage.getConfig();
        document.documentElement.setAttribute('data-theme', cfg.darkMode ? 'dark' : 'light');
    },

    saveAdminName: () => {
        const name = document.getElementById('admin-name').value.trim();
        if (!name) return;
        const cfg = Storage.getConfig();
        cfg.adminName = name;
        Storage.saveConfig(cfg);
        App.applyAdminName();
        alert('¡Nombre actualizado correctamente!');
    },

    applyAdminName: () => {
        const cfg = Storage.getConfig();
        const el = document.getElementById('sidebar-username');
        const avatar = document.getElementById('user-avatar');
        if (el) el.textContent = cfg.adminName || 'Administrador';
        if (avatar) avatar.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(cfg.adminName || 'Admin')}&background=2563eb&color=fff`;
    },

    saveMoneda: (val) => {
        const cfg = Storage.getConfig();
        cfg.moneda = val;
        Storage.saveConfig(cfg);
    }
};

window.onload = () => App.init();
