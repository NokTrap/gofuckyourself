
// == Web Familia: mantenimiento simulado ==

(function () {
    'use strict';

    if (location.hostname !== 'familia.edu.gva.es') return;

    if (document.getElementById('maintenance-demo')) return;

    function mostrarMantenimiento() {
        if (!document.body || !document.head) {
            setTimeout(mostrarMantenimiento, 100);
            return;
        }

        const overlay = document.createElement('div');
        overlay.id = 'maintenance-demo';

        overlay.innerHTML = `
            <div class="maintenance-card">

                <img
                    src="https://portal.edu.gva.es/03001647/wp-content/uploads/sites/852/2023/05/webfamilia-logo-trans-300x300.png"
                    alt="Web Familia"
                    class="maintenance-logo"
                >

                <div class="maintenance-tag">
                    AVISO DE MANTENIMIENTO · SIMULACIÓN
                </div>

                <h1>Estamos trabajando en la web</h1>

                <p>
                    El portal Familia GVA se encuentra
                    temporalmente en mantenimiento.
                </p>

                <p>
                    El servicio volverá a estar disponible
                    próximamente. Disculpe las molestias
                    ocasionadas.
                </p>

                <div class="maintenance-line"></div>

                <div class="maintenance-footer">
                    Generalitat Valenciana
                </div>

            </div>
        `;

        const style = document.createElement('style');

        style.textContent = `
            #maintenance-demo {
                position: fixed;
                inset: 0;
                z-index: 2147483647;
                background: #f3f5f8;
                display: flex;
                justify-content: center;
                align-items: center;
                padding: 20px;
                font-family: Arial, sans-serif;
                box-sizing: border-box;
            }

            .maintenance-card {
                background: white;
                width: 100%;
                max-width: 560px;
                padding: 45px 35px;
                border-radius: 12px;
                text-align: center;
                box-shadow: 0 8px 35px rgba(0,0,0,.08);
                color: #303846;
                box-sizing: border-box;
            }

            .maintenance-logo {
                width: 100px;
                height: 100px;
                object-fit: contain;
                margin-bottom: 20px;
            }

            .maintenance-tag {
                color: #64748b;
                font-size: 11px;
                letter-spacing: 1.2px;
                margin-bottom: 18px;
            }

            .maintenance-card h1 {
                font-size: 27px;
                margin-bottom: 20px;
            }

            .maintenance-card p {
                font-size: 15px;
                line-height: 1.7;
                color: #64748b;
            }

            .maintenance-line {
                height: 3px;
                width: 55px;
                background: #e3a72f;
                margin: 28px auto;
                border-radius: 5px;
            }

            .maintenance-footer {
                font-size: 13px;
                color: #64748b;
            }

            @media (max-width: 480px) {
                .maintenance-card {
                    padding: 35px 22px;
                }

                .maintenance-card h1 {
                    font-size: 23px;
                }
            }
        `;

        document.head.appendChild(style);
        document.body.appendChild(overlay);
    }

    mostrarMantenimiento();

})();
