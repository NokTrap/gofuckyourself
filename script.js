
(function () {
    'use strict';

    if (document.getElementById('github-test')) return;

    const aviso = document.createElement('div');

    aviso.id = 'github-test';
    aviso.innerHTML = `
        <div style="font-size:28px;">🚀</div>
        <div>
            <div style="font-size:17px;font-weight:bold;">
                ¡CONEXIÓN ESTABLEECIDA!
            </div>
            <div style="font-size:12px;opacity:.8;">
                JavaScript remoto ejecutado correctamente
            </div>
        </div>
    `;

    aviso.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        align-items: center;
        gap: 15px;
        background: linear-gradient(135deg, #171717, #333);
        color: white;
        padding: 18px 25px;
        border: 1px solid #00e676;
        border-radius: 16px;
        font-family: Arial, sans-serif;
        z-index: 2147483647;
        box-shadow: 0 8px 30px rgba(0,0,0,.4);
        animation: entrada 0.5s ease;
    `;

    const estilo = document.createElement('style');
    estilo.textContent = `
        @keyframes entrada {
            from { opacity: 0; margin-top: -30px; }
            to { opacity: 1; margin-top: 0; }
        }
    `;

    document.head.appendChild(estilo);
    document.body.appendChild(aviso);

    console.log('¡JavaScript remoto ejecutado correctamente!');
})();
