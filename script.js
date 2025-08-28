document.addEventListener('DOMContentLoaded', () => {
    const editor = document.getElementById('editor');

    // Asignar eventos a todos los botones con el atributo 'data-command'
    const commandButtons = document.querySelectorAll('[data-command]');
    commandButtons.forEach(button => {
        const command = button.dataset.command;
        button.addEventListener('click', () => {
            if (command === 'createLink') {
                const url = prompt('Ingresa la URL:');
                if (url) {
                    document.execCommand(command, false, url);
                }
            } else {
                document.execCommand(command, false, null);
            }
            editor.focus();
        });
    });

    // Eventos para los selectores de fuente y tamaño
    const fontName = document.getElementById('font-name');
    fontName.addEventListener('change', () => {
        document.execCommand('fontName', false, fontName.value);
        editor.focus();
    });

    const fontSize = document.getElementById('font-size');
    fontSize.addEventListener('change', () => {
        document.execCommand('fontSize', false, fontSize.value);
        const selectedSize = fontSize.options[fontSize.selectedIndex].text;
        const ptSize = selectedSize.match(/\d+pt/); // Extraer el tamaño en pt
        if (ptSize) {
            editor.style.fontSize = ptSize[0];
        }
        editor.focus();
    });

    // Eventos para los selectores de color (CORREGIDO)
    const foreColor = document.getElementById('fore-color');
    foreColor.addEventListener('change', () => { // Usamos 'change' en lugar de 'input'
        document.execCommand('foreColor', false, foreColor.value);
        editor.focus();
    });

    const backColor = document.getElementById('back-color');
    backColor.addEventListener('change', () => { // Usamos 'change' en lugar de 'input'
        document.execCommand('hiliteColor', false, backColor.value);
        editor.focus();
    });
    // Funcionalidad de "Nuevo Documento"
    const newDocButton = document.getElementById('new-doc');
    newDocButton.addEventListener('click', () => {
        if (confirm('¿Estás seguro de que quieres crear un nuevo documento? Se perderán los cambios no guardados.')) {
            editor.innerHTML = 'Escribe aquí...';
        }
    });

    // Función genérica para guardar archivos
    const saveFile = (content, defaultName, contentType) => {
        const fileName = prompt('Ingresa el nombre del archivo:', defaultName);
        if (!fileName) return; // El usuario canceló

        const blob = new Blob([content], { type: contentType });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
    };

    // Funcionalidad de "Guardar como TXT"
    const saveTxtButton = document.getElementById('save-txt');
    saveTxtButton.addEventListener('click', () => {
        saveFile(editor.innerText, 'documento.txt', 'text/plain');
    });

    // Funcionalidad de "Guardar como HTML"
    const saveHtmlButton = document.getElementById('save-html');
    saveHtmlButton.addEventListener('click', () => {
        const htmlContent = `
            <!DOCTYPE html>
            <html lang="es">
            <head>
                <meta charset="UTF-8">
                <title>Documento Guardado</title>
            </head>
            <body>
                ${editor.innerHTML}
            </body>
            </html>
        `;
        saveFile(htmlContent, 'documento.html', 'text/html');
    });

    // Funcionalidad de "Abrir Archivo"
    const openFileInput = document.getElementById('open-file');
    openFileInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            const content = e.target.result;
            editor.innerHTML = content;
        };
        reader.readAsText(file);

        // Resetear el input para poder abrir el mismo archivo de nuevo
        openFileInput.value = '';
    });
});