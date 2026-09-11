/* =========================================
   INSUMOS TIPS — Motor de Seguridad (Mantenido)
   ========================================= */

const API_URL = 'http://localhost:8080/api';
const ACTIVATION_KEY = 'INSUMOS_TIPS_ACT_TOKEN';
const CONFIG_KEY = 'INSUMOS_TIPS_CONFIG';

const ALLOWED_KEYS = [
    'PRIDECO-2026',
    'TIPS-2026-ADMIN'
];

const Security = {
    validate: (serial) => {
        if (!serial) return false;
        const input = serial.trim().toUpperCase();
        return ALLOWED_KEYS.includes(input);
    }
};

const Storage = {
    isAuthenticated: false,
    isActivated: () => Storage.isAuthenticated,
    activate: (serial) => {
        const valid = Security.validate(serial);
        if (valid) {
            Storage.isAuthenticated = true;
        }
        return valid;
    },
    getConfig: () => {
        const raw = localStorage.getItem(CONFIG_KEY);
        return raw ? JSON.parse(raw) : { darkMode: false, adminName: 'Administrador', moneda: 'MXN', serialVerificado: true };
    },
    saveConfig: (cfg) => localStorage.setItem(CONFIG_KEY, JSON.stringify(cfg)),

    // -- API INTEGRATION --

    getData: async () => {
        try {
            const [insumosRes, suscripcionesRes, historialRes] = await Promise.all([
                fetch(`${API_URL}/insumos`),
                fetch(`${API_URL}/suscripciones`),
                fetch(`${API_URL}/historial`)
            ]);
            
            const insumos = await insumosRes.json();
            const suscripciones = await suscripcionesRes.json();
            const historial = await historialRes.json();

            // Adaptar las propiedades de Spring (camelCase / mapeo) al frontend
            // Insumos
            const adaptedInsumos = insumos.map(i => ({
                id: i.idInsumo,
                nombre: i.nombre,
                categoria: i.categoria,
                descripcion: i.descripcion,
                cantidad: i.cantidad,
                unidad: i.unidad,
                fechaProx: i.fechaProx,
                frecuencia: i.frecuencia,
                proveedor: i.proveedor,
                responsable: i.responsable,
                monto: i.monto,
                prioridad: i.prioridad,
                estado: i.estado,
                foto: i.foto,
                fechaUltima: i.fechaUltima
            }));

            // Suscripciones
            const adaptedSuscripciones = suscripciones.map(s => ({
                id: s.idSuscripcion,
                nombre: s.nombre,
                categoria: s.categoria,
                descripcion: s.descripcion,
                fechaProx: s.fechaProx,
                frecuencia: s.frecuencia,
                monto: s.monto,
                moneda: s.moneda,
                metodo: s.metodo,
                correo: s.correo,
                responsable: s.responsable,
                proveedor: s.proveedor,
                estado: s.estado,
                prioridad: s.prioridad
            }));

            return { insumos: adaptedInsumos, suscripciones: adaptedSuscripciones, historial };
        } catch (error) {
            console.error('Error fetching data from API:', error);
            // Retornar estructura vacía por defecto en caso de error
            return { insumos: [], suscripciones: [], historial: [] };
        }
    },

    saveInsumo: async (insumo) => {
        const method = insumo.id ? 'PUT' : 'POST';
        const url = insumo.id ? `${API_URL}/insumos/${insumo.id}` : `${API_URL}/insumos`;
        
        await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(insumo)
        });
    },

    deleteInsumo: async (id) => {
        await fetch(`${API_URL}/insumos/${id}`, { method: 'DELETE' });
    },

    saveSuscripcion: async (suscripcion) => {
        const method = suscripcion.id ? 'PUT' : 'POST';
        const url = suscripcion.id ? `${API_URL}/suscripciones/${suscripcion.id}` : `${API_URL}/suscripciones`;
        
        await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(suscripcion)
        });
    },

    deleteSuscripcion: async (id) => {
        await fetch(`${API_URL}/suscripciones/${id}`, { method: 'DELETE' });
    },

    saveHistorial: async (historialRecord) => {
        await fetch(`${API_URL}/historial`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(historialRecord)
        });
    }
};
