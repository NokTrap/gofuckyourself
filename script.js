
(function () {
    'use strict';

    // Evitar duplicados
    if (document.getElementById('github-test')) return;

    const cartel = document.createElement('div');

    cartel.id = 'github-test';
    cartel.textContent = 'JS REMOTO ACTIVOu 🚀';

    cartel.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #00c853;
        color: white;
        padding: 18px 25px;
        font-size: 20px;
        font-weight: bold;
        border-radius: 12px;
        z-index: 2147483647;
        box-shadow: 0 4px 15px rgba(0,0,0,.3);
    `;

    document.body.appendChild(cartel);

    console.log('¡JavaScript de GitHub ejecutado correctamente!');
})();
