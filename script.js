

(function () {
    'use strict';

    if (location.hostname !== 'familia.edu.gva.es') return;

    if (document.getElementById('maintenance-demo')) return;

    function mostrarMantenimiento() {
        if (!document.body) {
            setTimeout(mostrarMantenimiento, 100);
            return;
        }

        const overlay = document.createElement('div');
        overlay.id = 'maintenance-demo';

        overlay.innerHTML = `
            <div class="maintenance-card">
                <div class="maintenance-icon">🔧</div>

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

        overlay.style.cssText = `
            position: fixed;
            inset: 0;
            z-index: 2147483647;
            background: #f3f5f8;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;
            font-family: Arial, sans-serif;
        `;

        const style = document.createElement('style');

        style.textContent = `
            .maintenance-card {
                background: white;
                width: 100%;
                max-width: 560px;
                padding: 45px 35px;
                border-radius: 12px;
                text-align: center;
                box-shadow: 0 8px 35px rgba(0,0,0,.08);
                color: #303846;
            }

            .maintenance-icon {
                font-size: 48px;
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
        `;

        document.head.appendChild(style);
        document.body.appendChild(overlay);
    }

    mostrarMantenimiento();

})();
