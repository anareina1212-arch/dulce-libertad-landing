// --- JS para interacciones y persistencia de datos ---

document.addEventListener('DOMContentLoaded', () => {

    // 1. GESTIÓN DEL SCROLL SUAVE PARA ANCLAS
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });


    // 2. FUNCIONALIDAD DEL MINI-DIARIO CON LOCALSTORAGE
    const diaryTable = document.getElementById('mini-diario');
    const editableCells = diaryTable.querySelectorAll('td[contenteditable="true"]');
    const storageKey = 'dulceLibertadDiaryData';

    // Función para guardar los datos en localStorage
    const saveDiaryData = () => {
        const data = [];
        editableCells.forEach((cell, index) => {
            data.push({
                index: index,
                content: cell.innerHTML // Usamos innerHTML para guardar posibles saltos de línea
            });
        });
        localStorage.setItem(storageKey, JSON.stringify(data));
    };

    // Función para cargar los datos desde localStorage
    const loadDiaryData = () => {
        const savedData = localStorage.getItem(storageKey);
        if (savedData) {
            try {
                const data = JSON.parse(savedData);
                data.forEach(item => {
                    if (editableCells[item.index]) {
                        editableCells[item.index].innerHTML = item.content;
                    }
                });
            } catch (error) {
                console.error("Error al parsear los datos del diario desde localStorage:", error);
            }
        }
    };

    // Añadir event listeners a las celdas editables para guardar al teclear
    editableCells.forEach(cell => {
        // 'input' se dispara con cada cambio en el contenido
        cell.addEventListener('input', saveDiaryData);
    });

    // Cargar los datos guardados al iniciar la página
    loadDiaryData();

});