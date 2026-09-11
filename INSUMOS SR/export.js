const Export = {
    excel: (data, fileName = 'Reporte_INSUMOS_TIPS.xlsx') => {
        const wb = XLSX.utils.book_new();
        
        // Hoja de Insumos
        const insumosWS = XLSX.utils.json_to_sheet(data.insumos);
        XLSX.utils.book_append_sheet(wb, insumosWS, "Insumos");
        
        // Hoja de Suscripciones
        const subscripcionesWS = XLSX.utils.json_to_sheet(data.suscripciones);
        XLSX.utils.book_append_sheet(wb, subscripcionesWS, "Suscripciones");
        
        // Hoja de Historial
        const historialWS = XLSX.utils.json_to_sheet(data.historial);
        XLSX.utils.book_append_sheet(wb, historialWS, "Historial");
        
        XLSX.writeFile(wb, fileName);
    },

    pdf: (data) => {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        doc.setFontSize(20);
        doc.text("Reporte Administrativo - INSUMOS TIPS", 10, 20);
        doc.setFontSize(12);
        doc.text(`Fecha de generación: ${new Date().toLocaleDateString()}`, 10, 30);
        
        doc.setDrawColor(0);
        doc.line(10, 35, 200, 35);
        
        // Resumen
        doc.text(`Total Insumos: ${data.insumos.length}`, 10, 45);
        doc.text(`Total Suscripciones: ${data.suscripciones.length}`, 10, 55);
        doc.text(`Total Historial: ${data.historial.length}`, 10, 65);
        
        // Listado de Insumos (Simple)
        doc.text("Resumen de Insumos:", 10, 80);
        let y = 90;
        data.insumos.slice(0, 10).forEach(i => {
            doc.text(`- ${i.nombre}: ${i.estado} ($${i.monto})`, 15, y);
            y += 7;
        });
        
        doc.save("Reporte_TIPS.pdf");
    },

    csv: (data) => {
        const combined = [...data.insumos, ...data.suscripciones];
        const headers = Object.keys(combined[0]).join(',');
        const rows = combined.map(item => Object.values(item).map(v => `"${v}"`).join(','));
        const csvContent = "data:text/csv;charset=utf-8," + headers + "\n" + rows.join("\n");
        
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "Export_TIPS.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
};
