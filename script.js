(function () {
  'use strict';

  console.log('Prueba de script remoto desde GitHub cargada correctamente');

  if (document.getElementById('badge-prueba-github')) return;

  const badge = document.createElement('div');
  badge.id = 'badge-prueba-github';
  badge.textContent = 'JS remoto activo';

  Object.assign(badge.style, {
    position: 'fixed',
    bottom: '12px',
    right: '12px',
    backgroundColor: '#111827',
    color: '#ffffff',
    padding: '6px 12px',
    borderRadius: '8px',
    fontSize: '12px',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    zIndex: '999999',
    pointerEvents: 'none',
    opacity: '0.9'
  });

  if (document.body) {
    document.body.appendChild(badge);
  }
})();
